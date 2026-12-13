import express from 'express'
import cors from 'cors'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const app = express()
const port = process.env.PORT || 3001
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDirectory = path.resolve(__dirname, '../dist')

app.use(cors())
app.use(express.json({ limit: '1mb' }))

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok' })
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

app.post('/api/generate', async (request, response) => {
  const { profile = {}, job = {}, language = 'en' } = request.body
  const isArabic = language === 'ar'
  const name = String(profile.name || '').trim()
  const title = String(profile.title || 'Professional')
  const experience = String(profile.experience || '').trim()
  const skills = String(profile.skills || '')
    .split(/[,\n]/)
    .map((skill) => skill.trim())
    .filter(Boolean)
  const achievements = String(profile.achievements || '').trim()

  const summaryParts = isArabic
    ? [
        `${title}${experience ? ` بخبرة ${experience}` : ''}`,
        job.title ? `يسعى لتقديم أثر قابل للقياس كـ ${job.title}${job.company ? ` لدى ${job.company}` : ''}` : '',
      ].filter(Boolean)
    : [
        `${title}${experience ? ` with ${experience} of experience` : ''}`,
        job.title ? `seeking to deliver measurable impact as ${job.title}${job.company ? ` at ${job.company}` : ''}` : '',
      ].filter(Boolean)

  const bullets = []
  if (achievements) bullets.push(achievements)
  if (skills.length) bullets.push(isArabic
    ? `قدرات قوية في ${skills.slice(0, 5).join('، ')}.`
    : `Strong capabilities across ${skills.slice(0, 5).join(', ')}.`)
  if (job.description) bullets.push(isArabic
    ? 'يربط الخبرة والإنجازات مباشرة بمتطلبات الوظيفة المستهدفة.'
    : 'Aligns experience and achievements directly with the target role requirements.')
  if (!bullets.length) bullets.push(isArabic
    ? 'تحسين مستمر وتنفيذ موثوق ونتائج قابلة للقياس.'
    : 'Continuous improvement, reliable execution, and measurable results.')

  response.json({
    provider: 'careerai-template',
    summary: isArabic
      ? `${name ? `${name}: ` : ''}${summaryParts.join('، ')}. يتميز بحل المشكلات بطريقة منظمة وتواصل قوي وتركيز واضح على تحقيق النتائج.`
      : `${name ? `${name}: ` : ''}${summaryParts.join(', ')}. Known for structured problem-solving, strong communication, and a clear focus on outcomes.`,
    skills: skills.length ? skills.slice(0, 12) : (isArabic
      ? ['حل المشكلات', 'التواصل', 'إدارة الوقت']
      : ['Problem solving', 'Communication', 'Time management']),
    bullets,
  })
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

app.use(express.static(distDirectory))
app.get(/^\/(?!api(?:\/|$)).*/, (_request, response) => {
  response.sendFile(path.join(distDirectory, 'index.html'))
})

app.listen(port, () => {
  console.log(`CareerAI API listening on http://localhost:${port}`)
})
