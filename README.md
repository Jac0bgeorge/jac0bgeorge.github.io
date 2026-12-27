# jac0bgeorge.github.io

Personal website of Jacob George: https://jac0bgeorge.github.io

- Each page is its own folder with an `index.html`, for example `chip-projects/` is https://jac0bgeorge.github.io/chip-projects/. Charts and their data sit inside the page that uses them.
- `assets/site.css` holds the shared look. `assets/site.js` is the phone menu and the visitor count in the footer. `assets/share/` holds the picture shown when a page is shared.
- `jacob-george-resume.pdf` is the resume. After replacing it, change the `?v=` code in every link to it, so browsers fetch the new file instead of a saved copy.
- `fonts/` holds Source Serif 4 and Source Sans 3, used under the SIL Open Font License.

There is no build step. Edit a file, commit, and GitHub Pages updates the site. The menu and footer are repeated in every page, so change them in all of them. When adding a page, add it to `sitemap.xml` too.

Visitor totals are collected with GoatCounter, without cookies.
