# Vercel deployment notes

This is a static site with no framework build step.

Recommended Vercel project settings:
- Framework preset: Other
- Build command: leave empty
- Output directory: leave empty (serve project root)
- Install command: leave empty
- Root directory: `.`

The current Vercel deployment can be a preview. Connect the GitHub repository later for automatic deployments on pushes to `main`.
