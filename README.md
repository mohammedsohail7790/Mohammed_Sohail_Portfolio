# Mohammed Sohail: portfolio

Personal portfolio site in plain HTML, CSS and JavaScript. No framework and no third-party requests.

## Live site

<https://mohammedsohail-ai.vercel.app>

Vercel builds and publishes every push to this branch automatically. `vercel.json` sets the build command, the output folder and the security headers, so the project needs no other settings.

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
| Colours (the `:root` block) and layout | `src/css/style.css` |
| Tool logos | `src/img/logos/` |
| Desert scenes behind the product screens | `src/img/scene/` |
| The CV behind the Download CV buttons | `src/Mohammed_Sohail_CV.pdf` (keep the file name) |
| Portrait, product screens and link-preview image (`share.png`) | `src/img/` |
| Security headers and caching | `vercel.json` |

The design matches the [GitHub profile](https://github.com/mohammedsohail7790/mohammedsohail7790). The desert scenes are rendered with that repository’s `scripts/profile/dune.cjs`, at sizes made for this site.

The typeface is [Inter](https://rsms.me/inter/), used under the SIL Open Font License (`src/fonts/OFL.txt`). Interface icons come from [Lucide](https://lucide.dev) (ISC).

Tool logos come from [Devicon](https://devicon.dev) (MIT) and [Simple Icons](https://simpleicons.org) (CC0). They are trademarks of their owners, shown to name the tools.
