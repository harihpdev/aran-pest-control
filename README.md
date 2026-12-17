# Aran Pest Control website

React, TypeScript and Vite website for Aran Pest Control.

## Run locally

```bash
npm install
npm run dev
```

## Build for GitHub Pages

```bash
npm run build
```

Vite writes the deployable static site to `docs/`. Commit the generated `docs/` folder along with the source files.

In the GitHub repository, open **Settings → Pages** and choose **Deploy from a branch**, then select the branch you publish from and the `/docs` folder.

The Vite base path is relative so the site and its images work from the repository's GitHub Pages URL.

## Notes

- The enquiry form is a front-end demo. It does not send or store submissions until connected to an email service or CRM.
- Some service and property photos are loaded from Unsplash and need an internet connection.
