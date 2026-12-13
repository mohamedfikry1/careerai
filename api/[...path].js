// Vercel catch-all for /api/*, so /api/generate and /api/jobs/search reach the
// same Express app without a rewrite that would hide the original path.
import app from '../server/app.js'

export default app
