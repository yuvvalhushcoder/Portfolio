# Yuvval Bhasin · Frontend portfolio

A responsive portfolio for my frontend development work, built with HTML, CSS and JavaScript. It showcases Grind Arena, GitQuest, RepoMind and selected merged contributions.

[Live portfolio](https://yuvval-portfolio.vercel.app/) · [GitHub profile](https://github.com/yuvvalhushcoder) · [LinkedIn](https://www.linkedin.com/in/yuvvalbhasin/)

## Run locally

```sh
npm ci
npm run dev
```

For production, run `npm run build` and `npm run preview`.

## How the current site works

The deployed homepage is defined in [index.html](index.html). CSS grid adapts the project layout to narrower screens. The GitQuest-inspired demo uses an SVG commit graph and JavaScript to toggle between an unmerged branch and a merge commit. The accessible live status explains each state. No backend or real repository is needed. Earlier React/TypeScript source remains in `src/` for reference.

## Selected project case studies

| Project | Problem and approach | Evidence |
| --- | --- | --- |
| Grind Arena | Coding progress scattered across platforms. Co-developed a dashboard with verification checks and improved the mobile experience after tester feedback. | [Public demo](https://grindarena.vercel.app/u/demo) |
| GitQuest | Beginners need a safe way to practise Git. Combines a simulated terminal with a visual commit graph. | [Play](https://gitquest-three.vercel.app/) · [Code](https://github.com/yuvvalhushcoder/gitquest) |
| RepoMind | Unfamiliar repositories are hard to navigate. Combines a file tree, architecture map and AI-assisted explanations. | [Demo](https://repomind-gamma.vercel.app/) |

## Manual verification

1. Open the live page, activate **git merge feature**, then select **Reset demo**. The visible graph and status should update both times.
2. Navigate to Projects, Open source and Contact using the header links.
3. Check the layout at 320, 390, 1024 and 1440 pixels. The page should not scroll horizontally.
4. Open each project link and confirm that it leads to the relevant demo or source.

The merge/reset interaction and these four viewport widths were checked on the deployed portfolio.

## Open-source contributions

- [Musical Match Saga #714](https://github.com/hannahro15/Musical-Match-Saga/pull/714): fixed mobile overflow caused by long storage keys; checked at 320px and ran 786 tests.
- [Primordial #33](https://github.com/kroy3/primordial-app/pull/33): improved readability of the JavaScript-disabled fallback.
- [Stopdeck #8](https://github.com/tohar241/stopdeck/pull/8): documented a responsive gradient banner using CSS clamp().
