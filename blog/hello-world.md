---
title: "Setting Up This Site"
date: 2026-12-07
summary: "A short placeholder post showing how markdown files in blog/ automatically appear on the homepage and publish to /blog/<blogname>/."
math: true
---

This is a starter blog post located at `blog/hello-world.md`. Any new `.md` file added inside `blog/` automatically appears in the **Blog** section on the homepage and lives at `/blog/<filename>/`.

## Writing with Markdown & Math

You can write regular Markdown, inline code like `torch.nn.Module`, code blocks, and KaTeX math (when `math: true` is set in the front matter):

$$\mathcal{L}(\theta) = -\frac{1}{N} \sum_{i=1}^{N} \log p_\theta(y_i \mid x_i)$$

```python
def greet(name: str) -> str:
    return f"Hello from {name}'s blog"
```

Replace or delete this file whenever you’re ready to publish your first real post.
