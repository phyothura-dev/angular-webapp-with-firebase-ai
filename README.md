<!-- cspell:ignore firebaserc prebuild railsstudent -->

# Angular Web App with Firebase AI Logic

An Angular 22 web application built as part of the **DevFest 2026 Workshop**:
[Build an Angular Web App with Firebase AI Logic Server Prompt Templates](https://railsstudent.github.io/devfest-2026-workshop/angular-firebase-ai-logic-server-prompt-template/).

This project demonstrates how to invoke **Firebase AI Logic Server Prompt Templates** securely from an Angular client using **App Check** and **Firebase Remote Config** (including real-time updates) without hardcoding prompts, model configurations, or template versions in frontend code.

## Features

- **Country Guide (`/country`)**: Generates a 3x3 vintage editorial food poster (`country-food-guide-v0-0-1`) or a 3D wildlife infographic poster (`country-animal-guide-v0-0-1`) for a selected country using `gemini-nano-banana-2.1` with Google Search grounding.
- **YouTube Video Summarizer (`/summarizer`)**: Accepts a public YouTube URL and returns a structured JSON summary (`summary`, `topic`, and `tags`) via `summarize-youtube-url-v0-0-1` (`gemini-3.8-flash`).
- **Server Prompt Templates (`TemplateGenerativeModel`)**: Keeps prompts, system instructions, schemas, and grounding tools on Firebase servers, enforced with **template-only mode**.
- **Firebase App Check (Debug Mode)**: Protects Firebase AI Logic endpoints with `ReCaptchaEnterpriseProvider` and `useLimitedUseAppCheckTokens: true`, using a pinned local debug token during development.
- **Firebase Remote Config + Real-Time Listener**: Dynamically switches between prompt template versions (`countryTemplateId`, `summarizeTemplateId`) at runtime and updates in-memory via `onConfigUpdate` without refreshing the browser.

## Tech Stack

- **Frontend**: Angular 22 (Standalone Components, Signals, Signal Forms), Tailwind CSS v4
- **Firebase**: Firebase SDK (`firebase/app`, `firebase/app-check`, `firebase/ai` with `AgentPlatformBackend`, `firebase/remote-config`), Firebase App Hosting Emulator
- **Tooling**: Node.js 24, TypeScript 6, Vitest, ESLint, Prettier, Knip, CSpell, Husky & Commitlint

## Prerequisites

- [Node.js 24+](https://nodejs.org/) (`.nvmrc` included)
- A Firebase project with:
  - **Firebase AI Logic** enabled (template-only mode recommended)
  - **Firebase App Check** enforced for Firebase AI Logic
  - **Firebase Remote Config** configured with `countryTemplateId` and `summarizeTemplateId`
  - **Server Prompt Templates** created (`country-food-guide-v0-0-1`, `country-animal-guide-v0-0-1`, `summarize-youtube-url-v0-0-1`)

## Local Setup

1. **Install dependencies** (using Node 24):

   ```bash
   nvm use
   npm install
   ```

2. **Link your Firebase project** in `.firebaserc`:

   ```bash
   npx firebase login
   ```

   Update `.firebaserc` with your Firebase Project ID under `"default"`.

3. **Configure local environment variables**:

   ```bash
   cp firebase/.env.example firebase/.env
   ```

   Set `APP_FIREBASE_WEB_APP_NAME` to your Firebase Web App nickname.

4. **Generate Firebase config & fetch Remote Config defaults**:

   ```bash
   npm run config:generate
   npm run config:fetch
   ```

5. **Start the Firebase App Hosting emulator**:
   ```bash
   npm run firebase:emulators:start
   ```
   Open `http://localhost:5005`, copy the `Firebase App Check debug token` from the browser console, register it in **Firebase Console → App Check → Apps → Manage debug tokens**, add it to `APP_FIREBASE_APPCHECK_DEBUG_TOKEN` in `firebase/.env`, re-run `npm run config:generate`, and restart the emulator.

## Useful Scripts

| Command                            | Description                                                                  |
| ---------------------------------- | ---------------------------------------------------------------------------- |
| `npm run firebase:emulators:start` | Start Firebase App Hosting emulator on `http://localhost:5005`               |
| `npm start`                        | Start Angular dev server (`ng serve`)                                        |
| `npm run build`                    | Run prebuild config scripts and build for production                         |
| `npm test`                         | Run unit tests with Vitest                                                   |
| `npm run lint`                     | Run Angular ESLint, circular dependency check (`knip`), and `cspell`         |
| `npm run config:generate`          | Generate `public/firebase.config.json` from `firebase/.env`                  |
| `npm run config:fetch`             | Fetch Remote Config defaults into `public/remote-config-defaults.json`       |
| `npm run config:pull`              | Pull live Remote Config template into `firebase/remote-config-template.json` |
| `npm run config:push`              | Deploy `firebase/remote-config-template.json` to Firebase Remote Config      |

## Workshop Reference

- Workshop Guide: [DevFest 2026 — Angular + Firebase AI Logic Server Prompt Templates](https://railsstudent.github.io/devfest-2026-workshop/angular-firebase-ai-logic-server-prompt-template/)
- Starter Repository: [railsstudent/devfest-2026-angular-ai-logic-starter](https://github.com/railsstudent/devfest-2026-angular-ai-logic-starter)
