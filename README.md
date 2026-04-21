# Runa CMS

> ⚠️ Work in progress — not ready for production use.

Headless CMS with visual in-place editing. Mark any element editable with a data attribute, save changes to a JSON file or GitHub.

## How it works

Add `data-cms="fieldName"` to any element. Click **Edit page** to activate the editor, make changes inline, hit **Save**.

```html
<h1 data-cms="title">Hello World</h1>
<p data-cms="author.name">John</p>

<ul data-cms="tags" data-cms-array>
  <li><span data-cms-item>Design</span></li>
</ul>
```

Nested objects use dot notation (`author.name`). Arrays use `data-cms-array` with `data-cms-item` on the editable leaf.

## Adapters

```ts
import { localAdapter } from "@cms/server/adapters/local";
import { githubAdapter } from "@cms/server/adapters/github";
```

- **local** — writes to a JSON file on disk
- **github** — commits changes directly to a GitHub repository
