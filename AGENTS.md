# Lizzy's portfolio — guide for coding agents

This repo is Lizzy's personal portfolio website. Lizzy (GitHub: `LizzyLisland`) owns the content and decides what goes on the site. The repo is hosted under `frmasood`, who manages hosting and the domain. Lizzy has write access.

## How the site works

- It is a plain static site: HTML, CSS, JS and images. There is no build step, framework, or package manager.
- GitHub Pages serves the `main` branch from the repo root. **Every push to `main` goes live** within about a minute.
- The live URL is https://lizzyli.art/ (custom domain, set by the `CNAME` file). Until DNS finishes propagating, use https://frmasood.github.io/lizzy_portfolio/.
- `.nojekyll` turns off GitHub's Jekyll processing. Do not delete it.

## Rules

1. **Use relative paths only** (`images/me.jpg`, `css/style.css`), never root-absolute ones (`/images/me.jpg`). The same files are served both at the domain root and under the `/lizzy_portfolio/` subpath on github.io, and only relative paths work in both places.
2. **Do not create, edit, or delete a `CNAME` file**, or change any Pages or domain settings. `frmasood` manages the domain.
3. **Check with Lizzy before pushing.** Show her what changed (a summary plus a local preview) and push only after she says yes.
4. **Keep images light.** Resize photos to at most ~2000px on the long edge and aim for under ~500 KB each. Avoid committing files over 10 MB. Never commit videos; embed them from YouTube or Vimeo instead.
5. **No secrets or private data.** That means no API keys, no personal phone numbers or home address unless Lizzy explicitly wants them public, and no `.env` files. The repo is public.
6. Keep pages responsive (they should work at phone width) and accessible (`alt` text on images, real headings, enough colour contrast).

## One-time setup on Lizzy's computer

Check each step first and skip it if it's already done.

1. **git**: run `git --version`. If git is missing, install it. macOS: `xcode-select --install`. Windows: `winget install Git.Git`.
2. **GitHub CLI**: run `gh --version`. If it's missing, install it. macOS: `brew install gh`. Windows: `winget install GitHub.cli`. Linux: see https://github.com/cli/cli#installation.
3. **Log in**: run `gh auth status`. If it doesn't show `LizzyLisland` logged in, Lizzy has to run this herself, because it opens a browser:
   ```
   gh auth login -h github.com -p https -w
   ```
   She should sign in as **LizzyLisland**. Then run `gh auth setup-git` so `git push` uses that login. HTTPS through `gh` is the simplest option; no SSH keys are needed.
4. **Clone** to a folder Lizzy chooses (ask her where):
   ```
   gh repo clone frmasood/lizzy_portfolio
   cd lizzy_portfolio
   ```
5. **Commit identity**: set it for this repo only, using Lizzy's private GitHub noreply email so her real email is never published:
   ```
   git config user.name "Lizzy Lisland"
   git config user.email "$(gh api user --jq '"\(.id)+\(.login)@users.noreply.github.com"')"
   ```
   (Ask Lizzy how she wants her name to appear, and adjust `user.name` if she prefers something else.)

## Making a change

1. **Sync first.** Other people may push too: `git pull --rebase origin main`
2. **Edit** the files. Ask Lizzy for her real content (bio, projects, images, links) rather than inventing any. If something is missing, use an obvious placeholder like `[Project description here]` and tell her.
3. **Preview locally** from the repo root:
   ```
   python3 -m http.server 8000
   ```
   Then open http://localhost:8000 and have Lizzy look. Check it at narrow phone width too.
4. **Commit** with a clear message, e.g. `git add -A && git commit -m "Add projects section"`.
5. **Push** once Lizzy approves: `git push origin main`. If the push is rejected because the remote has new commits, run `git pull --rebase origin main` and push again.
6. **Confirm it deployed**:
   ```
   gh api repos/frmasood/lizzy_portfolio/pages/builds/latest --jq .status
   ```
   Wait until this returns `built`, then open the live URL above and check the change is there. If it returns `errored`, show Lizzy the error. Don't keep pushing blind fixes.

## Suggested structure as the site grows

```
index.html        home page (must stay at the root)
css/style.css     shared styles
js/               scripts, if any
images/           photos and artwork
projects/         one HTML page per project, if needed
```

The current `index.html` is a placeholder with inline styles. Feel free to replace it entirely with Lizzy's real design.
