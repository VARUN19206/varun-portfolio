# Varun H. – Resume and Bio-data Website
BCSL504 Web Technology Lab, Assignment 1. HTML5, CSS3, JavaScript and jQuery only. No backend.

## Folder structure
    resume-portfolio/
    ├── index.html  about.html  education.html  skills.html
    ├── projects.html  certifications.html  contact.html
    ├── css/    style.css (design), icons.css (generated icons), fonts/
    ├── js/     script.js (JavaScript), jquery-functions.js (jQuery), jquery.min.js (library)
    ├── images/ profile.jpg, projects/, certificates/
    └── README.md

## 1. Run locally
Double-click `index.html`. Or run `python -m http.server 8000` in this folder and open http://localhost:8000

## 2. Edit personal information
- LinkedIn, HackerRank, NGO repo, EV repo: the `LINKS` object at the top of `js/script.js`.
- Text: edit the .html file for that page. Search for `[Add` to find the placeholders.
- The sidebar, phone and email repeat across pages, so use "Replace in all files" in VS Code.
  The form's recipient is `EMAIL` in `js/script.js`.
- Colours: the variables at the top of `css/style.css`.

## 3. Replace images
Save the new file with the same name in `images/`. Project pictures are SVG placeholders in
`images/projects/`; if you use a .png or .jpg, change the `src` in `index.html` and `projects.html`.

## 4. Deploy on InfinityFree
1. Sign up at infinityfree.com, create a hosting account and pick a free subdomain.
2. Open the File Manager and go into the `htdocs` folder.
3. Unzip `portfolio-htdocs.zip` on your computer and upload **the contents** so that
   `index.html` sits directly inside `htdocs` (not inside `htdocs/resume-portfolio`).
   Delete any default `index2.html` placeholder.
4. For many files FileZilla is the most reliable: use the FTP host, username and password
   shown in your InfinityFree account.
5. Open your subdomain. A new one can take some time to start working.
File names are case-sensitive on the server. Each file must be under 10 MB (all are).

## 5. Deploy on Netlify
Sign in at netlify.com, choose Add new project > Deploy manually, and drag this folder in.

## 6. Deploy on Vercel
Push the folder to a GitHub repository, then in vercel.com choose Add New > Project,
import it, keep Framework Preset "Other" with no build command, and Deploy.
(Or run `npx vercel` inside the folder.)

## Where the assignment requirements are shown
| Requirement | File |
|---|---|
| Multiple HTML pages and navigation | the seven .html files |
| CSS styling, responsive layout | css/style.css (media queries at the end) |
| JavaScript: validation, theme, links | js/script.js |
| jQuery: menu, popup, search, scroll, animation | js/jquery-functions.js |

Credits: jQuery (MIT), Lucide icons (ISC), Simple Icons (CC0), Poppins font (OFL).
