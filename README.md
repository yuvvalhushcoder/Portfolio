# Yuvval Bhasin — developer portfolio

A responsive React, TypeScript and Vite portfolio. The GitQuest preview is an interactive, local simulation. Project illustrations are interface schematics.

## Local development

```sh
npm ci
npm run dev
```

## Verification

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run preview
```

The content test renders the app without a browser. For a full Chromium viewport and keyboard check, install Playwright and its Chromium browser locally, build, then run `node scripts/browser-check.cjs`. Set `PLAYWRIGHT_MODULE` or `CHROMIUM_PATH` to use an existing installation. Set `SCREENSHOT_DIR` to capture screenshots. The browser check serves the built files through request interception and does not need a listening port.

An optional DOM interaction check runs with `node scripts/dom-check.cjs` when jsdom is installed. `JSDOM_MODULE` can point to an existing jsdom installation.

## Content

Project content is in `src/data/projects.ts`. Background, skills and verified contribution links are in `src/App.tsx`. The contact section links to LinkedIn and GitHub. There is no message delivery backend.
