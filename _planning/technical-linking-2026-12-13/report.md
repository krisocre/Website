# ReviewRemoval.ca technical SEO and internal linking audit

**Completed locally on December 13, 2026.** The audit covers 189 indexable destinations, the custom 404 document and 11 alternate homepage section routes. Of the 190 HTML documents, 186 were updated. The entire homepage matches the pre-edit file byte for byte, including its first three sections. The production site was inspected read-only.

## What changed for a business owner

- Someone evaluating a paid service can follow links from pricing to the managed process and the guide to evaluating a proposal. The managed-process page now receives links from 18 different pages, up from nine. The fake-review guide went from 14 referring pages to 23, and pricing from 28 to 33.
- Someone handling a negative review can follow the issue that actually applies. A genuine complaint, a possibly fabricated experience, a group posting incident, a staff threat and a privacy disclosure lead to different evidence or reporting guidance. Assessment links appear where the reader has a specific case to assess.
- The Knowledge Centre now has manually selected companion resources for each of its 145 entries. All 27 longer industry and research posts have three related cards alongside their inline links. The seven core guides have separate related lists for their own readers. Sources, research qualifications and policy distinctions remain in the articles.
- Canadian service coverage and the French landing page gained links in the main content of relevant resources. The national page went from six to 13 incoming main-content links and the French page from two to five. No city or keyword-variation pages were added.
- The existing research directory at `/blog/data/` previously appeared in Google with a generic README title, two H1s and no links to the associated studies. It now pairs nine studies with downloadable data, explains what each table measures and provides citation guidance. It keeps the same public URL and canonical. Three pages now link to it. Its site title, description, single H1, collection and breadcrumb markup are explicit.

## Before and after

| Measure | Before | After |
| --- | ---: | ---: |
| Known indexable destinations | 189 | 189 |
| Entries in the XML sitemap | 188 | 189 |
| All internal anchor occurrences inspected | 6,723 | 7,138 |
| Links from one indexable page to another | 5,678 | 6,078 |
| Cross-page links in main content | 1,618 | 1,998 |
| Distinct source-page / destination-page pairs | 2,435 | 2,727 |
| Incoming links to the homepage, including section anchors | 1,923 | 1,950 |
| Incoming main-content links to the homepage | 255 | 274 |
| Pages linking to the homepage from main content | 184 | 185 |
| Pages linking to the homepage from any placement | 188 | 188 |
| Orphan indexable pages | 1 | 0 |
| Indexable pages with at most two referring pages, including orphans | 113 | 0 |
| Indexable pages within two clicks of the homepage, including the homepage | 188 | 189 |
| Broken internal file or fragment references | 0 | 0 |

The comparison uses the same destinations in both snapshots. The original 188 sitemap entries were supplemented with the live, search-visible research directory before counting. The larger all-anchor figure includes self-links, navigation and research downloads. The cross-page figures count only links between distinct indexable pages. The main-content figures exclude menus, breadcrumbs, tables of contents, author boxes, forms and footers. Fragment links to pricing and assessment count toward the homepage. The smallest units in the inventories are individual HTML anchors, so repeated links differ from unique referring pages. Homepage shortcuts canonicalized to the homepage are excluded from the graph to avoid inflating results.

The change removes some formerly generic recommendations. For example, the general policy guide still has 40 main-content references, down from 83. A reader can now go straight from a specific question to its evidence worksheet, reporting instructions or relevant Canadian resource. Every indexable destination has at least three distinct referring pages. From the homepage, 18 are one click away and 170 are two clicks away.

## Indexing and 404 investigation

| Check | Evidence and action |
| --- | --- |
| Search visibility | The December 12 Search Console export covers September 25 through December 10, 2026. It reports 49 clicks and 6,322 impressions across all countries. Canada contributed 31 clicks and 2,621 impressions. The reporting and appeals guide earned 795 impressions and six clicks. The homepage earned 501 impressions and 20 clicks. Ahrefs' zero-keyword figure therefore understates actual Google visibility. Individual URL indexing decisions still require Search Console inspection. |
| Canonicals, robots and sitemap | All 188 URLs in the live pre-change sitemap returned 200 directly, declared their own canonical, permitted indexing and were allowed by robots.txt. The sitemap agreed with the local baseline. The English and French landing pages had reciprocal alternate-language links. The data directory was the only addition to the sitemap. It retains its original canonical. No valid sitemap entry was removed. |
| Titles, duplication and thin content | The 188 sitemap pages had unique titles and meta descriptions. The comparison found no identical main content. Many Knowledge Centre entries are short, single-question answers. The length screen flagged 144 pages under 300 words in the extracted content. This flags pages for query-level review and is not, on its own, a reason to merge or deindex them. |
| Crawlability | Service, pricing, appeal and article destinations are linked with ordinary HTML anchors. The research catalogue and editorial links work with JavaScript disabled. The site's 11 section shortcuts keep the homepage canonical and remain outside the sitemap. |
| Reported 33 broken URLs | The exact Ahrefs export was unavailable. The live crawl checked 317 distinct internal linked paths. No current internal target returned a persistent 404 or redirected. Two research assets initially returned 503 and both served the expected file on retry. Twelve identifiable retired service/directory/study URLs correctly returned 404. Three unrelated missing-path controls also returned true 404 responses. No evidence identified an accidentally deleted Google resource, so zero broken links were repaired and no redirects were added. |
| Protocol and other variants | HTTP on the apex homepage and the pricing guide returned 200 with an HTTPS canonical. The www host redirected. A permanent HTTP-to-HTTPS redirect is a remaining hosting improvement. It should preserve the path and query and be tested on pricing, the homepage and ad-tagged URLs. The repository only configures the review-check API worker. No edge changes were made. The working homepage and extensionless HTML variants also declared their preferred canonical. |

The project report of 298 functioning crawled pages may include URL variants and downloadable files. The 189 count here is the verified indexable HTML inventory. The 33 reported 404s cannot be attributed individually until the Ahrefs URLs are available.

## Validation

- Rebuilt blog articles, core guides and domain metadata in an isolated copy. Compared the resulting main-content link inventories with all 190 working-tree documents. They matched.
- Validated local HTML targets, fragments and asset paths before and after. Independently checked all 197 distinct paths gaining a link occurrence against production. Each returned 200 directly. Thirteen linked section destinations already exist live. Six additional self-links target new sections in the local research directory and become available together with its HTML.
- Ran the site's SEO, launch, site, homepage, Google-service positioning, Google-focus, measurement, Tag Manager, lead-source, acknowledgement-storage, text-coverage and Knowledge Centre checks. Browser coverage included desktop and narrow mobile layouts, navigation with JavaScript disabled, calculators and simulated form paths. Knowledge Centre and long-form article browser checks passed.
- The Turnstile test referenced an old frontend asset version. Updated its two test expectations to the existing production asset version. One initial browser run timed out during a simulated retry. Three consecutive reruns of the corrected test passed, including 111 backend checks per run, and seven instrumented runs passed. The cause of the isolated timeout was unconfirmed. Testing used localhost and mocks without sending a customer lead.
- Checked existing page heads, form markup, script tags, embeds and external anchor counts against the baseline. Existing standalone HTML documents retained those integrations. No homepage, CSS, production JavaScript, analytics, prices or form backend changes were required. The new explicit research index uses the site's existing shared assets and measurement installation.
- Homepage SHA-256 before and after was `c44951da4bc3a103f5b8c0f56d1c5ecdf34c58660b79381bb0a18dc1dd275b3a`.

## Measurement after publication

Record the release date. In Search Console, compare two complete 28-day periods with the country set to Canada and the same search type, device and page/query cohort. Compare cost, hiring, fake-review and appeal searches separately. For the homepage, pricing, process, evidence and top appeal pages, check impressions, clicks and CTR at comparable average positions. Inspect the research directory after recrawl. In existing lead reporting, check whether Canadian organic enquiries and qualified cases increase. A broader set of search queries or a rise in informational clicks alone cannot establish an increase in paying customers.

## Evidence and changed files

- [All modified files, including generators, generated pages, tests and reports](modified-files.txt)
- [Before-and-after incoming links, referring pages and homepage click depth for every indexable page](page-comparison.csv)
- [Individual link additions, removals and anchor changes](link-changes.csv)
- [Live linked-path responses](live-linked-paths.csv)
- [Retired routes, URL variants, controls and additional live probes](route-checks.csv)

The audit files are stored under the repository's private planning directory. No publishing or deployment action was taken.
