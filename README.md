# Mohammed Sohail: portfolio

Personal portfolio site. Plain HTML, CSS and JavaScript, with no build step and no external requests.

## Run it locally

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Publish it with GitHub Pages

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, pick the branch that holds these files and the `/ (root)` folder, then save.
3. The site appears at <https://mohammedsohail7790.github.io/Mohammed_Sohail_Portfolio/>.

If you use a custom domain, update the `canonical`, `og:url` and `og:image` addresses at the top of `index.html`.

## Where things are

| To change | Edit |
| --- | --- |
| Text, projects, jobs, links | `index.html` |
| Colours (the `:root` blocks) and layout | `css/style.css` |
| The example call in the hero | `lines` and `captured` in `js/main.js`, and the matching record in `index.html` |
| The CV behind the Download CV buttons | `Mohammed_Sohail_CV.pdf` (keep the file name) |
| Portrait and link-preview image | `img/portrait.jpg`, `img/share.png` |

The typeface is [Mona Sans](https://github.com/github/mona-sans), used under the SIL Open Font License (`fonts/OFL.txt`).
