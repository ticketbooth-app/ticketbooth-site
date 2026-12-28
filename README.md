# ticketbooth website

Landing page and documentation for ticketbooth.

```sh
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # static site in out/
```

- Docs are markdown in `content/docs/`; the order and icons are in `lib/site.ts`.
- Set `published` in `lib/site.ts` once the package is on npm.
- Pushing to `main` deploys to GitHub Pages (`.github/workflows/pages.yml`). In the repository, set
  Settings → Pages → Source to "GitHub Actions" once.
- Screenshots in `public/screens/` show made-up demo projects. Never capture real ones.
