# alex-dmft.github.io

Personal homepage built with plain Jekyll for GitHub Pages.

## Structure

- `index.md` — Bio text shown in the homepage hero
- `_config.yml` — Name, role, affiliation, avatar path, and social links
- `blog/*.md` — Blog posts (automatically published at `/blog/<filename>/`)
- `research/*.md` — Research write-ups (automatically published at `/research/<filename>/`)
- `assets/img/` — Put your portrait photo here (e.g. `profile.jpg`) and update `author.avatar` in `_config.yml`
- `assets/cv.pdf` — Put your CV PDF here (configured via `author.cv` in `_config.yml`)

## Adding a New Blog Post

Create `blog/<blogname>.md`:

```markdown
---
title: "My Post Title"
date: 2026-12-08
summary: "One or two sentence summary shown on the homepage."
math: true # optional, enables KaTeX
---

Your markdown content here...
```

## Adding a New Research Entry

Create `research/<researchname>.md`:

```markdown
---
title: "Project or Paper Title"
date: 2026-12-08
venue: "Preprint" # optional
authors: "Alex Dimofte, Co-Author" # optional
summary: "Short overview shown on the homepage."
paper: "https://arxiv.org/abs/..." # optional
code: "https://github.com/alxdmft/..." # optional
---

Your write-up here...
```

## Local Preview (optional)

With Homebrew Ruby (`brew install ruby` and `gem install bundler`):

```bash
bundle install
bundle exec jekyll serve --livereload
```
