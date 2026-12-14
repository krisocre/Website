# Maintaining the Google Review Knowledge Centre

The directory lives at `/blog/index.html`. Each core resource belongs to one subject in `catalogue.cjs`. A guide can link to other subjects without increasing its count. Existing articles, datasets and calculators keep their original addresses.

## Updating an answer

1. Edit the resource in its subject’s CommonJS file. Check the live policy, court decision, regulator notice or dataset that supports the answer. For announcements, separate publication date, rollout, geography and the period covered by any numbers.
2. For a case, identify the proceeding, jurisdiction and stage. An allegation, interim ruling or court order can tell a different story from a final judgment. Check for subsequent decisions. Keep the moderation outcome open when the record ends there.
3. Give the article’s diagram two short labels that explain a decision or comparison. For a new resource, pick a unique slug and search intent. Check existing titles before assigning a topic.
4. Keep the original publication date of a revised article. Record a substantive update date in the resource. Update a directory date when the directory changes. Refresh the search snippet in `descriptions.cjs` when an abbreviated answer would lose context.

When a sentence points to a specific next step, link the relevant words with Markdown link syntax in the section body. Use a local HTML page (and an existing fragment where useful) or the homepage. Select three to five distinct companion resources in related.cjs. The sidebar uses their current catalogue titles. Keep commercial links in passages that help a business decide what to submit or whether to commission work.

## Building and checking

Run from the repository root with Node and Python with Pillow.

```text
python knowledge-src/illustrate.py
node build-blog.cjs --knowledge-only
node set-live-domain.cjs https://reviewremoval.ca
node knowledge-src/check.cjs
node knowledge-src/browser-check.cjs
node seo-audit.cjs
node launch-check.cjs
```

The domain command rebuilds metadata for the entire static site locally. Review its diff before publishing. The browser check uses Playwright Chromium and a loopback server. Set `CHROMIUM_PATH` to an installed Chromium executable if required.

Use Search Console’s Canadian page-and-query data to identify unanswered questions. When two guides receive the same queries, read both before expanding either. Add a separate resource when the reader needs a different answer or action.
