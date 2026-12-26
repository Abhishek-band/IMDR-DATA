# IMDR Nexus – AI setup

## 1. Vercel project settings

Set the Vercel **Root Directory** to `imdr-nexus`. Keep the build command as `npm run build`, install command as `npm install`, and output directory as `dist`. The `api/chat.ts` serverless function is located inside this project root.

## 2. Add the Gemini API key securely

1. Create an API key in Google AI Studio.
2. Open Vercel → Project → Settings → Environment Variables.
3. Add `GEMINI_API_KEY` with the key value.
4. Select Preview and Production (and Development if needed).
5. Save, then redeploy.

**Important:** Add the key only as a Vercel server-side environment variable. Never put it in a `VITE_...` variable or commit it to GitHub. The browser calls the same-origin `/api/chat` endpoint; the key stays on the server.

## 3. Features implemented in this branch

- StudySync Copilot, ProfileForge and CaseCracker call the secure `/api/chat` endpoint.
- PlacePrep AI requests camera permission, shows the real webcam feed, uses browser speech recognition for transcription, counts a small set of filler words, and asks the backend for a follow-up interview question.
- DocuMind accepts local TXT, Markdown and CSV files, previews them, and can send their text with a question to the AI endpoint.

## 4. Current limitations

- PlacePrep eye-contact scoring, emotion analysis and voice-confidence scoring are not implemented. The interface deliberately labels eye-contact analysis as unavailable rather than showing fake percentages.
- Browser speech recognition support varies; use a current Chrome browser and grant microphone permission.
- DocuMind currently reads TXT, MD and CSV only. PDF/DOCX extraction, persistent document storage, embeddings and page-level citations need a document-processing pipeline.
- ProfileForge currently provides AI guidance through chat; downloadable resume templates and structured resume parsing are future work.
- CaseCracker's AI coach is connected, but saving/exporting complete case work and rubric-based scoring still need implementation.
- The chat endpoint uses Gemini 2.5 Flash. Provider availability and quotas depend on the configured Google AI account.

## 5. Local development

Create an untracked `.env.local` only if you are running a compatible local serverless setup. Set `GEMINI_API_KEY` in the server environment. Do not commit secrets. Vercel CLI can run the project with its API functions using `vercel dev`.
