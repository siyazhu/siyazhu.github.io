# Siya Zhu Personal Homepage

Static academic homepage for GitHub Pages.

Production domain: https://www.siyalab.com

The English site is served from the repository root. Simplified Chinese pages
live under `/zh/`, with a page-matched language switch in the main navigation.

## Pages setup

- Repository: use a user-site repository such as `siyazhu.github.io` when possible.
- GitHub Pages source: deploy from the `main` branch, root folder.
- Custom domain: `www.siyalab.com`.

## DNS

Set a `CNAME` record:

```text
www -> <your-github-username>.github.io
```

Optional: configure the apex domain `siyalab.com` with GitHub Pages DNS records so it redirects to `www.siyalab.com`.
