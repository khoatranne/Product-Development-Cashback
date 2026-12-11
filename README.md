# Product-Development-Cashback

## Developer Setup & Workflow Guide

Live preview URL: `https://fuvmakerspace.page/final/momo/`

### 1. Clone the repository

*(Make sure `khoatranne` has added your GitHub account under **Repo → Settings → Collaborators** if you need push access.)*

```bash
git clone https://github.com/khoatranne/Product-Development-Cashback.git
cd Product-Development-Cashback
```

### 2. Folder structure & paths (Important)

The root of this repository is served directly at `https://fuvmakerspace.page/final/momo/` as static HTML/CSS/JS (there is no build step on the server).

- Put your entry page at `index.html` in the repo root.
- **Always use relative paths** for your own files (e.g. `./styles.css`, `./app.js`, `./assets/logo.png`).
  - **Do NOT** use leading-slash paths like `/styles.css` or `/app.js` — those resolve against the main Makerspace site root, not `/final/momo/`.

### 3. Test locally before pushing

Run any simple static server from the repo root, for example:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

### 4. Daily Git workflow

Always pull before starting work to avoid conflicts:

```bash
git pull origin main
```

When you're ready to share changes:

```bash
git add .
git commit -m "Describe your change"
git push origin main
```

### 5. Seeing your changes live

Pushing to GitHub updates the repository; the live site (`https://fuvmakerspace.page/final/momo/`) updates whenever `git pull` is run on the server. Let `khoatranne` know when you push changes that need to go live.
