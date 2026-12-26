# Jason Asamoah's portfolio

A single-page portfolio built with Next.js, TypeScript and Tailwind CSS. It exports to static files, so any free static host can serve it.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site at http://localhost:3000 |
| `npm run preview` | Builds the static site and serves it at http://127.0.0.1:4173 |
| `npm test` | Builds, then runs the logic, browser and accessibility tests (needs Google Chrome) |
| `npm run lint` | Checks the code |

## Changing the content

- **Projects, experience, skills and links:** `content/site.ts`
- **Chat answers:** `content/answers.ts`
- **CV button:** put the PDF in `public/` and set `resume` in `content/site.ts`
- **Demo video:** add `video` to a project in `content/site.ts`, with either a file in `public/videos/` or a Loom id. It only loads when someone presses play.

## Publishing

Every push to `main` is linted and tested, then published to GitHub Pages by `.github/workflows/publish.yml`. After adding or changing a custom domain in the Pages settings, run the workflow again so the links match the new address.

## The chat

Answers are written in advance and matched by keywords in `lib/chat.ts`, so the chat is free and has no message limit. The chat component only needs a `Responder`, a function that takes a question and returns an answer. To use a real AI model later, write one that calls an API.
