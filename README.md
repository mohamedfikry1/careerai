# CareerAI

A bilingual Arabic/English AI CV and job-search web application built with vanilla HTML, CSS, JavaScript, Express, and public job listings.

## Features

- English and Arabic interface with RTL support
- Professional CV preview and PDF printing
- Rule-based CV content generation
- Automatic public job search
- Job match scoring
- Responsive navigation and mobile layout
- Login and contact demos

## Run locally

Install dependencies:

```powershell
npm install
```

Start the frontend and backend:

```powershell
npm run dev:all
```

Open `http://localhost:5173`.

To build and serve the complete application from one server:

```powershell
npm run build
npm start
```

Open `http://localhost:3001`.

## API

- `GET /api/health`
- `POST /api/generate`
- `POST /api/jobs/search`
- `POST /api/contact`

## Important delivery notes

- CV generation is currently template/rule-based, not connected to a hosted AI model.
- Authentication is a UI demo and does not create real accounts or sessions.
- Job listings come from Remotive and Arbeitnow public APIs.
- The contact endpoint validates submissions but does not send email until an email provider is configured.
- External provider availability and job-list freshness depend on third-party APIs.
