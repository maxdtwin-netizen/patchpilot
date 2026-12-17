# PatchPilot

A dark-themed bug tracking and project management app that runs entirely in the browser. Built as a portfolio project.

## Features

- Dashboard with statistics and charts calculated from your data
- Projects with a detail workspace, search and status filters
- Issues with severity, assignee, status and screenshot attachments
- Drag-and-drop Kanban board
- Activity tracking
- Simulated local AI assistant: bug analysis, report improvement, reproduction steps, release notes and project health
- One-click demo data restore

## Technology

React, TypeScript, Vite, Tailwind CSS, Lucide React and Recharts. Records are stored in LocalStorage and screenshots in IndexedDB.

## Run locally

Requires Node.js 20 or newer.

```
npm install
npm run dev
```

Open the address that Vite prints.

## Build and check

```
npm run typecheck
npm test
npm run build
npm run preview
```

The production site is written to `dist`.

## Deploy to Netlify

1. Push this repository to GitHub.
2. In Netlify, add a new site by importing the repository.
3. Netlify reads `netlify.toml`: build command `npm run build`, publish directory `dist`.
4. Deploy.

The app does not use URL routes, so no SPA redirect rule is needed. No environment variables or API keys are required.

## Limitations

- The assistant follows fixed local rules. No AI service is connected.
- There is no authentication, cloud synchronization or multi-user support. "Administrator" is a profile label.
- Data belongs to one browser and site address, so local data does not appear on the deployed site. Clearing site data removes it.
- Automated tests cover demo data, screenshot validation and assistant output only.
