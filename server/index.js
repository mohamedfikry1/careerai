import express from 'express'
import cors from 'cors'
import path from 'node:path'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { AgentError, generateCv, hasKey, modelName } from './agent.js'

const app = express()
const port = process.env.PORT || 3001
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const projectRoot = path.resolve(__dirname, '..')
const distDirectory = path.resolve(projectRoot, 'dist')

// Load .env from the project folder when it exists. The key lives there and only there:
// it is never imported by src/, never committed, and never sent to the browser.
function loadEnvFile(envPath) {
  if (typeof process.loadEnvFile === 'function') {
    try {
      process.loadEnvFile(envPath)
      return
    } catch {
      return // no .env yet: the app still runs, /api/generate explains what is missing
    }
  }
  // Older Node versions have no process.loadEnvFile, so read the file by hand.
  try {
    const text = readFileSync(envPath, 'utf8')
    for (const line of text.split(/\r?\n/)) {
      const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/)
      if (!match) continue
      const value = match[2].replace(/^['"]|['"]$/g, '')
      if (!(match[1] in process.env)) process.env[match[1]] = value
    }
  } catch {
    // No .env: same as above.
  }
}

loadEnvFile(path.join(projectRoot, '.env'))

app.use(cors())
app.use(express.json({ limit: '1mb' }))

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok', ai: hasKey(), model: modelName() })
})

app.post('/api/jobs/search', async (request, response) => {
  const { profile = {}, job = {}, language = 'en' } = request.body
  const title = String(job.title || profile.title || '').trim()
  const country = String(profile.country || '').trim()
  const experience = String(profile.experience || '').trim()
  const skills = String(profile.skills || '')
    .split(/[,\n]/)
    .map((skill) => skill.trim())
    .map((skill) => skill.toLowerCase())
    .filter(Boolean)
  const description = String(job.description || '').trim()

  if (!title) {
    return response.status(400).json({
      error: language === 'ar' ? 'مسمى الوظيفة مطلوب للبحث.' : 'A job title is required.',
    })
  }

  const jobs = []
  const fetchOptions = { signal: AbortSignal.timeout(12000) }

  try {
    const remotiveUrl = `https://remotive.com/api/remote-jobs?search=${encodeURIComponent(title)}&limit=25`
    const remotiveResult = await fetch(remotiveUrl, fetchOptions)
    if (remotiveResult.ok) {
      const remotiveData = await remotiveResult.json()
      for (const item of remotiveData.jobs || []) {
        jobs.push({
          id: `remotive-${item.id}`,
          title: item.title,
          company: item.company_name,
          location: item.candidate_required_location || 'Remote',
          description: item.description?.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 500) || '',
          url: item.url,
          source: 'Remotive',
          date: item.publication_date,
        })
      }
    }
  } catch {
    // Continue to other public sources if Remotive is unavailable.
  }

  try {
    const arbeitnowResult = await fetch('https://www.arbeitnow.com/api/job-board-api', fetchOptions)
    if (arbeitnowResult.ok) {
      const arbeitnowData = await arbeitnowResult.json()
      for (const item of arbeitnowData.data || []) {
        if (!item.title?.toLowerCase().includes(title.toLowerCase().split(' ')[0])) continue
        jobs.push({
          id: `arbeitnow-${item.slug}`,
          title: item.title,
          company: item.company_name,
          location: item.location || (item.remote ? 'Remote' : 'Not specified'),
          description: item.description?.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 500) || '',
          url: item.url,
          source: 'Arbeitnow',
          date: item.created_at ? new Date(item.created_at * 1000).toISOString() : null,
        })
      }
    }
  } catch {
    // Continue with jobs already collected.
  }

  const uniqueJobs = [...new Map(jobs.map((jobItem) => [jobItem.url, jobItem])).values()]
  const safeJobs = uniqueJobs.filter((jobItem) => /^https?:\/\//i.test(jobItem.url))
  const titleTerms = title.toLowerCase().split(/[\s-]+/).filter((term) => term.length > 2)

  const scored = safeJobs.map((jobItem) => {
    const text = `${jobItem.title} ${jobItem.description}`.toLowerCase()
    let score = 0
    for (const term of titleTerms) if (text.includes(term)) score += 3
    for (const skill of skills) if (skill && text.includes(skill)) score += 2
    if (experience) {
      const experienceYears = Number.parseInt(experience, 10)
      if (experienceYears >= 5 && /\b(senior|lead|principal)\b/i.test(text)) score += 3
      if (experienceYears <= 2 && /\b(junior|entry.level)\b/i.test(text)) score += 3
    }
    if (jobItem.location && country && jobItem.location.toLowerCase().includes(country.toLowerCase())) score += 4
    if (jobItem.location?.toLowerCase().includes('remote')) score += 2
    if (description) {
      for (const word of description.toLowerCase().split(/\W+/).filter((term) => term.length > 4)) {
        if (text.includes(word)) score += 1
      }
    }
    if (jobItem.description && skills.some((skill) => jobItem.description.toLowerCase().includes(skill))) score += 2
    return { ...jobItem, matchScore: Math.min(99, 45 + score) }
  })

  scored.sort((first, second) => second.matchScore - first.matchScore)
  return response.json({ query: { title, country, skills }, count: scored.length, jobs: scored.slice(0, 18), sources: ['Remotive', 'Arbeitnow'] })
})

// The CV is written by the Gemini agent in server/agent.js, not from a template.
app.post('/api/generate', async (request, response) => {
  const { profile = {}, job = {}, language = 'en' } = request.body || {}
  const isArabic = language === 'ar'

  const hasSomething = ['name', 'title', 'skills', 'experience', 'achievements'].some(
    (field) => String(profile?.[field] || '').trim(),
  )
  if (!hasSomething) {
    return response.status(400).json({
      code: 'empty_profile',
      error: isArabic
        ? 'اكتب اسمك ومهاراتك الأول، عشان الذكاء الاصطناعي يكتب سيرة من معلوماتك.'
        : 'Add your name, skills or experience first so the AI has something real to write from.',
    })
  }

  try {
    const result = await generateCv({ profile, job, language: isArabic ? 'ar' : 'en' })
    return response.json(result)
  } catch (error) {
    const known = error instanceof AgentError ? error : null
    const status = known?.status || 502
    const code = known?.code || 'agent_error'
    const message = known?.message || 'The AI request failed. Try again in a moment.'
    console.error(`[generate] ${code}: ${message}${known?.hint ? ` (${known.hint})` : ''}`)
    return response.status(status).json({ error: message, code })
  }
})

app.post('/api/contact', (request, response) => {
  const name = String(request.body.name || '').trim()
  const email = String(request.body.email || '').trim()
  const message = String(request.body.message || '').trim()
  if (!name || !email || !message) {
    return response.status(400).json({ error: 'Name, email, and message are required.' })
  }
  return response.json({ success: true, message: 'Your message is ready to be delivered by your configured support service.' })
})

// The web app manifest needs the manifest media type for install prompts to work
// on every browser; express.static would guess it.
app.get('/manifest.webmanifest', (_request, response) => {
  response.type('application/manifest+json').sendFile(path.join(distDirectory, 'manifest.webmanifest'))
})

// The service worker must be served from the site root so it can control the whole app.
app.get('/sw.js', (_request, response) => {
  response.set('Cache-Control', 'no-cache')
  response.type('application/javascript').sendFile(path.join(distDirectory, 'sw.js'))
})

app.use(express.static(distDirectory))
app.get(/^\/(?!api(?:\/|$)).*/, (_request, response) => {
  response.sendFile(path.join(distDirectory, 'index.html'))
})

app.listen(port, () => {
  console.log(`CareerAI API listening on http://localhost:${port}`)
  console.log(hasKey() ? `AI: Gemini (${modelName()})` : 'AI: no GEMINI_API_KEY in .env yet, so /api/generate will explain what to add')
})
