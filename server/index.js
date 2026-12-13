import app from './app.js'
import { hasKey, modelName } from './agent.js'

const port = process.env.PORT || 3001

app.listen(port, () => {
  console.log(`CareerAI API listening on http://localhost:${port}`)
  console.log(hasKey() ? `AI: Gemini (${modelName()})` : 'AI: no GEMINI_API_KEY in .env yet, so /api/generate will explain what to add')
})
