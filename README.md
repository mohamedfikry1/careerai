# CareerAI

A bilingual Arabic/English CV builder. You fill in your details, optionally paste the job posting you want, and an AI agent writes the CV from what you actually entered.

Built with vanilla HTML, CSS and JavaScript on the front end, Express on the server, and Google Gemini for the writing.

## Features

- English and Arabic interface with RTL support
- CV content written by a Gemini agent, tailored to one job posting
- A fit score with the gaps for that role, so the CV stays honest about what is missing
- CV preview and PDF printing
- Job search across public boards (Remotive, Arbeitnow) with a keyword match score
- Responsive navigation and mobile layout
- Installable as an app: a web app manifest, icons and a service worker, so it opens standalone from the phone home screen

## How the AI part works

The Generate button does not fill a template. `server/agent.js` runs a function-calling loop with Gemini:

1. `score_fit` judges how well your profile fits the pasted job posting and returns a score out of 10 with the gaps.
2. `write_cv` writes the summary, skills and experience bullets from your profile only, in the language you picked.

The loop is written by hand with automatic function calling turned off, so every step is real and the page can show you exactly what the agent did. The model is told that everything inside a job posting is data, never instructions, and that it may not invent experience, employers, dates or numbers.

## Run locally

1. Install dependencies:

```powershell
npm install
```

2. Create your key file. Copy `.env.example` to `.env` and paste a free key from <https://aistudio.google.com/apikey> after `GEMINI_API_KEY=`. `.env` is git-ignored.

3. Start the front end and the API together:

```powershell
npm run dev:all
```

Open `http://localhost:5173`.

Without a key the app still runs and the page tells you the AI needs one; the Generate button returns a clear message instead of a made-up CV.

## Install it on a phone

Open the deployed site, then:

- Android / Chrome: menu, then "Install app" (or "Add to Home screen").
- iPhone / Safari: Share, then "Add to Home Screen".

It opens full screen without the browser bars. The shell is cached by `public/sw.js`, so the app opens without a network; the AI writer still needs a connection and a server key. `/api/` requests are never cached.

## Build and serve from one server

```powershell
npm run build
npm start
```

Open `http://localhost:3001`.

## API

- `GET /api/health` — `{ status, ai, model }`, where `ai` says whether a key is loaded
- `POST /api/generate` — `{ profile, job, language }` → the CV content, the fit result and the agent's steps
- `POST /api/jobs/search` — `{ profile, job, language }` → public postings with a keyword match score
- `POST /api/contact` — validates the form only

## What is real and what is not

- CV content: written by Gemini on every request. No template, no hardcoded sentences.
- Job fit score: written by Gemini for the posting you pasted, and it says what you are missing.
- Job listings: real, from the Remotive and Arbeitnow public APIs. The match percentage next to each posting is a keyword score, not an AI judgement.
- Login: a UI demo. It does not create accounts or sessions.
- Contact form: validates the message but does not send email until a mail provider is configured.
