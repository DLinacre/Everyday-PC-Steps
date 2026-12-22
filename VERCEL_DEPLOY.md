# Vercel deployment

Static site with no build step.

## Project settings

- Framework preset: Other
- Root directory: `.`
- Install command, build command and output directory: leave empty
- Plan: Hobby (personal, non-commercial use only)

## Connect GitHub to the existing project (one time)

Status on 22 December 2026: **not connected**. Pushing branches, opening a pull request and merging it produced no Vercel deployment.

1. In the Vercel dashboard, open the existing project **everyday-pc-steps**. Do not import the repository as a new project.
2. Open **Settings → Git** and connect the GitHub repository `DLinacre/Everyday-PC-Steps`. If it is not listed, give the Vercel app on GitHub access to it.
3. Check that the production branch is `main`.

## First deployment: preview before production

1. In the project, open **Deployments** and select **Create Deployment**.
2. Enter the name of the branch with the changes (for the open pull request, `arena/aea4b9de-everyday-pc-steps`), or `main` once it is merged. A branch other than `main` makes a preview and leaves the live site alone.
3. On the preview, check the homepage, search and filters, all six guides, `/favicon.svg` and `/sitemap.xml`.
4. If it is all correct, merge the pull request (or, if already merged, use **Create Deployment** with `main`). A deployment of `main` replaces the live site.

After that, pushes to other branches create previews and pushes to `main` go live.

## If something goes wrong

Use **Instant Rollback** on the project's production deployment. On Hobby you can go back to the immediately previous one. After a rollback, new pushes do not replace the live site until you undo the rollback.

## Hosting choices

Checked against each company's published terms on 22 December 2026. Terms change, so check again before moving. This is not legal advice.

| Host (free tier) | Commercial use (adverts, affiliate links) | Things to know |
|---|---|---|
| Vercel Hobby (current) | **Not allowed**: personal, non-commercial only | Vercel may remove content without notice. Its data processing agreement says its processor terms apply to Pro and Enterprise customers; it does not say they cover Hobby. Content may be used for AI training unless you opt out. |
| Cloudflare (Workers static assets or Pages) | No restriction found | Static page requests are free and unlimited. Data processing agreement included. Free services can be ended. The agreement from 15 January 2027 lets Cloudflare add cookies or scripts for some features (with a way to turn them off where possible), which could affect the privacy page. |
| Netlify Free | Allowed | Hard limit of 300 credits a month; when used up, every project pauses. Data processing agreement included. |
| GitHub Pages | Not for online businesses or sites mainly for commercial transactions | 100 GB a month soft bandwidth limit. |

Sources: [Vercel terms](https://vercel.com/legal/terms) and [DPA](https://vercel.com/legal/dpa); [Cloudflare terms](https://www.cloudflare.com/terms/) and [the 2027 version](https://www.cloudflare.com/terms-update/); [Netlify agreement](https://www.netlify.com/legal/self-serve-subscription-agreement/); [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

**Suggestion:** stay on Vercel Hobby while the site has no adverts or affiliate links. Decide on a host before adding any. Moving is simple because the site is plain files, but the address would change unless the site has its own domain.
