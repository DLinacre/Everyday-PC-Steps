# Vercel deployment

Static site with no build step.

## Project settings

- Framework preset: Other
- Root directory: `.`
- Install command, build command and output directory: leave empty
- Plan: Hobby (personal, non-commercial use only)

## Connect GitHub to the existing project (one time)

Status on 22 December 2026: **not connected**. Pushing a branch and opening a pull request produced no Vercel deployment.

1. In the Vercel dashboard, open the existing project **everyday-pc-steps**. Do not import the repository as a new project.
2. Open **Settings → Git** and connect the GitHub repository `DLinacre/Everyday-PC-Steps`. If it is not listed, give the Vercel app on GitHub access to it.
3. Check that the production branch is `main`.

## First deployment: preview before production

1. In the project, open **Deployments** and select **Create Deployment**.
2. Enter the branch name `arena/2873a5a8-everyday-pc-steps`. This makes a preview and leaves the live site alone.
3. On the preview, check the homepage, search and filters, all three guides, `/favicon.svg` and `/sitemap.xml`.
4. If it is all correct, use **Create Deployment** again with `main`. This replaces the live site.

After that, pushes to other branches create previews and pushes to `main` go live.

## If something goes wrong

Use **Instant Rollback** on the project's production deployment. On Hobby you can go back to the immediately previous one. After a rollback, new pushes do not replace the live site until you undo the rollback.
