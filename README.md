# TaskPulse Web

A TypeScript + React (Vite) web frontend paired with an automated **GitHub Actions CI/CD pipeline**, designed to mirror the `TaskItem` contract from TaskPulse Mobile while automating type-checking, Vitest unit tests, production builds, GitHub Pages deployment, and tagged release archives.

## Overview

- **Fetches tasks from a REST API:** Calls `${VITE_API_BASE_URL}/todos?_limit=15` (defaults to JSONPlaceholder).
- **Displays task status:** Renders each item's ID, title, and completion state (checkmark + strikethrough when completed).
- **Refresh & retry:** Includes a manual refresh button and a retry action if the request fails.
- **Environment badge:** Shows a `DEV` or `PROD` badge in the header via `VITE_ENV`.
- **Shared model shape:** `TaskItem` (`id`, `title`, `completed`) matches the Flutter mobile app's data model.

## Project Structure

```text
taskpulse-web-app/
├── .github/workflows/web-ci-cd.yml
├── src/
│   ├── __tests__/apiService.test.ts
│   ├── components/TaskList.tsx
│   ├── config/appConfig.ts
│   ├── services/apiService.ts
│   ├── types/task.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Local Setup & Commands

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Type-check, run unit tests, and build for production
npm run lint
npm test
npm run build

# Preview production bundle locally
npm run preview
```

## CI/CD Pipeline

Defined in `.github/workflows/web-ci-cd.yml`:

- **Pull requests & pushes to `main`:**
  1. Checks out the repository and sets up Node.js 20 with npm caching.
  2. Installs dependencies with `npm ci`.
  3. Runs TypeScript type-checking (`npm run lint` / `tsc --noEmit`).
  4. Runs unit tests (`npm test` / `vitest run`).
  5. Builds the production bundle (`npm run build`) with `VITE_ENV=prod` and uploads `dist` for GitHub Pages.
- **Pushes to `main`:** Deploys the built artifact to **GitHub Pages**.
- **Version tags (`v*`, e.g., `v1.0.0`):** Zips `dist` into `taskpulse-web-<tag>.zip`, attaches it to a **GitHub Release**, and deploys to **GitHub Pages**.

## GitHub Repository Settings, Variables & Secrets

1. **Enable GitHub Pages:** Go to **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
2. **Optional build variable:** Under **Settings → Secrets and variables → Actions → Variables**, add `VITE_API_BASE_URL` to point at your own backend instead of JSONPlaceholder.
3. **Release publishing token:** The workflow uses the built-in `GITHUB_TOKEN` with `contents: write`, `pages: write`, and `id-token: write` permissions—no extra third-party deploy secret is required for GitHub Pages or GitHub Releases.
