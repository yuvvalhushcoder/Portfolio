# Yuvval Bhasin · Portfolio


A personal site built with React, TypeScript, Tailwind CSS and Framer Motion. Explore the project gallery, open a project for details, or use the contact panel.


[Live site](https://yuvval-portfolio.vercel.app/)


![Portfolio preview](https://github.com/user-attachments/assets/923dfab9-72aa-4ebd-a586-452308cc2566)


## Run locally


```sh
npm ci
npm run dev
```


Open the local URL printed by Vite. To check a production build, run `npm run lint`, then `npm run build` and `npm run preview`.


## Explore the code


- [App layout](src/App.tsx) connects the page sections and modal state.
- [Project data](src/data/projects.ts) supplies the gallery entries.
- [Contact panel](src/components/ContactModal.tsx) handles the contact interface.

## How project enquiries work

The contact panel has two entry points. A visitor can start a general enquiry from the hero section or ask about a specific project from the gallery. Both paths use the same contact form.

[ProjectModal](src/components/ProjectModal.tsx) passes the project name to `openContact` in App. App stores that name separately from the selected gallery item and passes it to ContactModal as `initialProject`. Opening the form from the hero resets the name to an empty string.

### Manual check

1. Open a project in the gallery and start an enquiry. Check that the form refers to that project.
2. Close the dialogs and open the general contact form from the hero. Check that the previous project name is gone.
3. Repeat with another project at a narrow viewport. Check that the form and close button remain reachable.

[Featured projects on GitHub](https://github.com/yuvvalhushcoder#featured-projects)
