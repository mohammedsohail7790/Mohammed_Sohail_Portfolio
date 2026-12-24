# Mohammed Sohail: portfolio

Personal portfolio site in plain HTML, CSS and JavaScript. No framework and no third-party requests.

## Deploy on Vercel

1. Go to <https://vercel.com/new> and import this repository.
2. Leave every setting as it is. `vercel.json` already sets the build command, the output folder and the security headers.
3. Select **Deploy**.

The build fills in the site's address for link previews and search engines from Vercel's own settings, including a custom domain once you add one. Redeploy after adding a domain. To override it, set a `SITE_URL` environment variable, such as `https://example.com`.

## Work on it locally

```sh
npm run build
npx serve dist
```

## Where things are

| To change | Edit |
| --- | --- |
| Text, projects, jobs, links | `src/index.html` |
| Colours (the `:root` blocks) and layout | `src/css/style.css` |
| The example call in the hero | `lines` and `captured` in `src/js/main.js`, and the matching record in `src/index.html` |
| The CV behind the Download CV buttons | `src/Mohammed_Sohail_CV.pdf` (keep the file name) |
| Portrait, product screens and link-preview image | `src/img/` |
| Security headers and caching | `vercel.json` |

The typeface is [Mona Sans](https://github.com/github/mona-sans), used under the SIL Open Font License (`src/fonts/OFL.txt`).
