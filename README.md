# rene-portfolio

Static site built with Astro, deployed to Cloudflare Workers static assets.

## Add content

- Article: add `src/content/articles/<name>.md` with `title`, `topic`, `summary`, optional `date`, and `draft`.
- Solution: copy a file in `src/content/solutions/` and edit it. Only `number`, `title`, `icon` and `summary` are required.
- Icons are the file names in `src/icons/`.

`draft: true` hides an article from the live site. It does **not** hide it on GitHub: this repository is public.

## Run locally

    npm install
    npm run dev      # shows drafts
    npm run build

## One-time setup after the first push

1. Settings > Code security: turn on CodeQL default setup, secret scanning, push protection and Dependabot alerts.
2. SonarQube Community Build needs no setup: `scripts/sonar.sh` starts it inside each run and fails on any open
   security or reliability issue. It keeps no history. Image digests in the script are updated by hand.
3. Cloudflare: create an API token from the "Edit Cloudflare Workers" template. In GitHub, create the
   environment `production`, limit it to `main`, and add `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` to it.
4. Settings > Rules: protect `main`. Require a pull request and the `build`, `trivy` and
   `sonarqube` checks, then add the CodeQL result once it has run.
