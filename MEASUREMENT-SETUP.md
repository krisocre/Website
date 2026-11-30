# ReviewRemoval conversion measurement — updated November 22, 2026

## Referring websites on lead records — November 30, 2026

The private lead attribution record pairs the existing channel with the external referring hostname when available. Its consent and expiry follow the existing channel rules. The source and hostname appear in the lead sheet's Reason column. The current owner email contains the contact details, submitted links and customer comments. Analytics events exclude the hostname. See FORM-SETUP.md for deployment and missing-source behaviour.

## Cookie prompt restored — November 22, 2026

Visitors without a saved choice see a compact card at the bottom right on
desktop and a bottom bar on phones. Saved choices take effect immediately.
The footer’s **Cookie choices** button reopens the settings. Analytics,
advertising and Clarity still follow the existing consent rules. The shared
prompt assets use `20261122-cookie-prompt`.

## Clarity installation verified — November 20, 2026

The live homepage loaded project `zgfh10ebvj` after the separate replay choice
and received HTTP 204 from Microsoft's `/collect` endpoint. A fresh visit
made no Clarity requests until that choice was recorded. In DevTools Network,
use **All** and filter for `clarity.ms` to see the tag GET and the collector POST.
Test on the plain homepage with the matching project open in Clarity.

The runtime update `20261120-clarity-campaign` also accepts a standard Google
paid campaign source and medium for Clarity, with an optional numeric campaign
ID or the fixed public `google_review_removal_canada` campaign name. It still
blocks unknown query values and keeps the existing Google Analytics and Ads
URL rules. Visitors still control replay from the footer.

## Microsoft Clarity session replay — November 19, 2026

ReviewRemoval uses project `zgfh10ebvj`. The website loads the tag after
visitors enable **Session replay (Microsoft Clarity)** in **Cookie choices**,
either through **Choose settings** or **Accept optional**. Existing saved Google
analytics and advertising choices do not enable replay. The form and its
confirmation are explicitly masked before the recorder loads.

In the Clarity project, go to **Settings → Setup → Advanced Settings** and turn
**Cookies** off to enable [Clarity Consent Mode](https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-mode).
The website sends the Clarity API analytics permission after replay opt-in,
along with an advertising storage denial. The website handles installation, so
keep the Clarity tag out of Google Tag Manager.

After publishing the updated website, visit `https://reviewremoval.ca/`, enable
session replay in the footer, then scroll through pricing and the form. In the
Clarity project, open **Recordings** to find the visit or **Heatmaps → Scroll**
to compare section reach once sessions are collected. Only visits that enable
replay on a supported page can contribute data.

## Automatic cookie banner removed — November 13, 2026

The cookie panel now starts hidden on every visit. It opens only when a visitor
uses Cookie choices in the footer. Existing saved preferences still apply;
without a saved choice, optional analytics and advertising remain disabled.
Submitting an enquiry does not require a cookie choice or open the panel.
Removing the automatic prompt reduces measurement coverage for new visitors
who do not open the footer settings. No consent is inferred from browsing.

The settings, independent choices, withdrawal, browser privacy signal and
English/French controls remain available. Forms, security checks, source
classification rules, tracking IDs and confirmed-lead logic are unchanged.
Publish the updated HTML and measurement.js together; the runtime cache
version is `20261113-footer-choices`. CSS retains its current version.
Nothing was deployed automatically. This section supersedes the earlier
automatic-banner presentation notes below.

## ChatGPT Ads campaign — November 12, 2026

The approved landing URL is:
`https://reviewremoval.ca/?utm_source=chatgpt&utm_medium=cpc&utm_campaign=google_review_removal_canada`.
These three exact public campaign values are now accepted by the URL privacy
guard and preserved in measured page_location so GA4 can attribute the session
to `chatgpt / cpc`. Arbitrary query text remains suppressed. No canonical tag,
page_path, form-field data, destination ID or consent rule was changed.

The private lead-source enum adds `paid_chatgpt`, labelled `Paid - ChatGPT Ads`.
Existing Google click-ID precedence and organic/referral classification remain.
The compatible Reason prefix works with the existing backend; updating the
standalone ReviewRemoval Code.gs to a New version adds the same label to the
separate Traffic Source column/top notification line. See FORM-SETUP.md for
copy-and-paste parameters and the release steps.

Measurement JS and main JS references use `20261112-chatgpt-ads`; the cookie
stylesheet retains `20261112-cookie-banner`. Publish these website files
together. Nothing was deployed. This is UTM/source tracking, not an installed
OpenAI conversion Pixel or Conversions API.

## Visible cookie choices — November 12, 2026

The first-visit controls are now a compact, non-modal banner fixed near the
bottom of the browser window, with the existing ReviewRemoval colours.
Accept, Reject and Settings are visible immediately. Saved choices hide the
prompt; the footer Cookie choices button allows review and withdrawal.
Accept and Reject retain equal styling. The banner does not lock the page,
trap focus or automatically grant consent. It respects mobile safe areas,
scrolls internally on short screens, and preserves English/French controls.

Dismissal and reopening preserve the visitor's scroll position and return
focus to the previous field or opener. Google IDs, consent defaults, GPC,
preference storage, confirmed-lead tracking, form handling, security checks,
pricing and legal policy versions remain unchanged. Earlier references to
footer-only controls below describe the previous presentation.

Banner assets use `?v=20261112-cookie-banner`. Publish the changed HTML,
measurement.js and measurement.css together; no automatic deployment.
Checks and the full file list are in
`.seo-private/cookie-banner-20261112/REPORT.md`.

## November 8: current lead action

The owner supplied a new **Submit lead form (1)** snippet with destination
**AW-18449308865/EVurCIn11LQdEMG5qN1E**. The LOCAL configuration now uses
this label instead of `HqdzCIv5z4gdEMG5qN1E`; it does not send both. The owner
subsequently reported that connecting the tag in Google's interface worked.
That connection report is not an agent-run live confirmed-lead test.

The existing runtime already sends a conversion after the backend confirms
`result: success`, with advertising consent and a random transaction ID.
Only the label changed. The supplied `gtag_report_conversion` click wrapper
was not pasted onto a submit button: a click alone does not confirm a saved
request. Existing consent, deduplication, nominal CAD $1 lead value, safe
parameters, GTM/GA4 IDs and Apps Script integration remain intact.

For the Ads destination/test choose **AW-18449308865**. The separate
**ReviewRemoval / GTM-NJ2W494M** container owns the existing GA4 route; no
second Ads conversion tag was added there. Select **Submit lead form (1)**
as the intended campaign lead goal; the previously supplied Purchase label
`KSgVCKDDzrQdEMG5qN1E` is not used for enquiry submissions.

Publish the updated `measurement-config.js` to activate this local label
change; it has not been deployed by the agent. After publication, refresh
the site's cache and verify a consented, clearly labelled test assessment
through that action's Tag Assistant flow. Confirm the event's exact send_to
and that it fires once only after successful storage. The current configuration
below supersedes historical November 3–6 label references.

## November 6: existing GTM container installation

The supplied container **GTM-NJ2W494M** is now configured through the existing
measurement module on all 34 HTML pages. The single local measurement bootstrap
is immediately after `<head>`; its deferred scripts establish the existing
consent controls. After analytics consent, one asynchronous request loads
`https://www.googletagmanager.com/gtm.js?id=GTM-NJ2W494M` and queues the standard
`gtm.start` / `gtm.js` event. Rejecting consent does not load it. No unconditional
noscript iframe or second pasted loader bypasses consent.

The publicly published container was inspected on November 6: it contains GA4
destination **G-9LFJWP87F0**, and no copy of the existing Ads destination. Keep
`ga4MeasurementId: null` in the site's direct-tag configuration; GTM owns that
GA4 initialization. The existing direct Ads destination and confirmed-success
conversion label remain unchanged. Do not add another tag for the same Ads
conversion into GTM without deliberately migrating the current route.

The container loads for analytics consent. The existing Ads tag loads separately
for advertising consent. With both choices accepted, these are two different
products/destinations, each loaded once. Withdrawal sets the managed GA4 disable
flag and updates consent; the existing Google code unloads on the next page load,
without discarding an unfinished enquiry. The unsafe-URL guard also applies to
GTM, including pages whose URLs accidentally contain personal information.

**Account setting to review before publication:** the captured container has
automatic user-provided data capabilities enabled. In the Google tag settings
for this destination, open **Allow user-provided data capabilities** and turn
that feature off. This website does not supply customer emails, names, phone
numbers, addresses or review text to measurement. The local implementation sets
`user_data` to an empty value, repeats that opt-out on its Ads conversion events,
and disables Google Signals/ad personalisation. These site controls do not edit
Google account settings or prove that future container changes are safe. See
[Google's tag settings](https://support.google.com/analytics/answer/12131703)
and [user-provided data controls](https://support.google.com/analytics/answer/14077171).

Safe consented events are also available as GTM Custom Events:
`reviewremoval_page_view`, `reviewremoval_quote_cta_click`,
`reviewremoval_quote_form_start`, `reviewremoval_generate_lead`, and applicable
contact events. Their fields use the existing allowlist only. For a GA4 confirmed
lead, configure a GA4 Event tag using **Custom Event**
`reviewremoval_generate_lead`, GA4 event name `generate_lead`, and measurement ID
`G-9LFJWP87F0`; require analytics consent. This container currently has its base
GA4 tag, not that custom lead event tag. Do not configure a second GA4 page_view
tag for the custom page-view event: the container already sends its base view.
Keep automatic `form_submit` / form interactions as diagnostics, not primary
lead conversions. A CTA click is not a saved lead.

The code and public Google libraries were tested locally with every Google
collection endpoint intercepted. One GTM script and one existing Ads loader
were requested after their respective consent choices; the captured GA4 base
page view was not duplicated. A synthetic submission still emitted the existing
Ads action, and no submitted email, email hash or review text appeared in the
captured requests. This is not proof of live Google Ads attribution or account
settings. No real leads or collection requests were sent; no account changes or
production deployment were performed.

Verification: run `node gtm-check.cjs`, `node measurement-check.cjs`,
`node launch-check.cjs` and `node seo-audit.cjs`. Once approved and published,
accept the relevant measurement choice before using Tag Assistant to check the
container. Recheck rejection/withdrawal as well as successful submissions.
The implementation follows Google's
[web-container guidance](https://support.google.com/tagmanager/answer/14847097)
and preserves the site's existing basic opt-in consent behaviour.

## Current audit and configuration

November 4 troubleshooting: the two supplied Google Ads emails are byte-for-byte identical, including destination `AW-18449308865/HqdzCIv5z4gdEMG5qN1E`, CAD $1 value and the Submit lead form action. The live ReviewRemoval configuration already matches. Two campaigns using this same lead action do not require two tags; verify each campaign includes the intended conversion goal in Google Ads. ReviewsBoost's public configuration is currently disabled and must not inherit this brand's identifiers without confirming the intended site/account mapping.

A published-site browser check reproduced a Tag Assistant connection problem: plain and valid auto-tagged visits could initialize the Ads destination after consent, but `_dbg=1` and numeric `gtm_debug` debug URLs could not. The local URL guard now permits those narrowly validated debug values. Consent, unsafe-query suppression, canonical event URLs and confirmed-submission-only conversion behavior are unchanged. The check intercepted Google requests; it did not submit a real lead, send a conversion or prove account attribution. Publish the updated `measurement.js` and refresh its hosting cache before testing the change on the live site; nothing was deployed automatically.

- Existing Google Ads destination: **AW-18449308865**, retained.
- Before November 6, no GA4 Measurement ID or GTM container was configured in
  this source. The new container/destination are described above; `gtag.js`
  itself is still distinct from the GTM container.
- Current Google Ads action: **Submit lead form (1)**, with destination
  **AW-18449308865/EVurCIn11LQdEMG5qN1E**, supplied November 8. This replaces
  the earlier November 3 lead label in the existing measurement module.
- Existing consent controls and the confirmed-lead hook are retained. One GTM
  container was added on November 6; no duplicate container or submit-button
  click conversion was added.
- There are currently no `mailto:` or `tel:` links on the published pages.
- Cloudflare's live hosting response injects a RUM beacon independently of the
  repository. It is not a GA4/GTM install and is not managed by this module.

`measurement-config.js` is the single source of destination settings:

```js
window.ReviewRemovalMeasurementConfig = Object.freeze({
  googleTagManagerId: 'GTM-NJ2W494M',
  tagManagerGa4MeasurementId: 'G-9LFJWP87F0',
  ga4MeasurementId: null,
  googleAdsId: 'AW-18449308865',
  googleAdsLeadConversionLabel: 'EVurCIn11LQdEMG5qN1E'
});
```

The null GA4 value deliberately disables the direct GA4 route, because the new
container owns GA4 initialization. It is not a production placeholder. The Ads
account and conversion label come from the supplied tag;
no account settings were changed.

With the current configuration, the existing Ads base destination loads only
after advertising consent. Native Ads lead conversions are enabled for confirmed
submissions after that consent. The container's GA4 base tag uses analytics
consent; the site does not initialize its GA4 destination again.
After analytics consent, a small in-memory verification log records safe event
signals even when GA4 is unconfigured; it is not a remote analytics service.

## Events and conversion roles

| Event | Exact trigger | Conversion role |
| --- | --- | --- |
| `page_view` | Once per page after eligible analytics consent; automatic config page views are disabled | Observation only; never a primary conversion |
| `quote_cta_click` | Click on a same-origin link to `#quote`; location is a fixed enum | Secondary diagnostic event; do not bid on it |
| `quote_form_start` | First eligible user input/change or review-count click inside the assessment form; focus alone does not count | Secondary diagnostic event |
| `generate_lead` | The existing Apps Script request returns explicit JSON `result: success` | Primary GA4 key event candidate: confirmed enquiry, not a paid order, qualified lead or successful removal |
| `email_click` | Actual mailto link click, if such a link is added | Secondary intent signal, not a confirmed enquiry |
| `phone_click` | Actual telephone link click, if added | Secondary intent signal, not a connected call |
| Google Ads `conversion` | The same confirmed response, advertising consent and a real conversion label | Primary Ads action candidate; choose one reporting/bidding route for this lead |

Do not mark the generic submit event, button clicks, the displayed success panel,
or validation attempts as primary conversions. Automatic GA4 form_submit can
fire before an asynchronous request is confirmed.

The checked-in backend appends the sheet row before returning success. A success
response with `notification_sent: false` is still a confirmed saved enquiry and
counts once. Network/HTTP/JSON errors and backend `result: error` do not count.
The legacy “no recipient” error can still display the existing warning, but its
error string is not treated as sufficient confirmation for measurement.

The browser prevents a second lead signal for the same form on the same page.
Direct Ads conversions use an independently random transaction ID, never a
name, address, email hash, profile URL or form-derived identifier. This is not
server-side deduplication across reloads or separate requests. The existing
backend does not return a persistent receipt ID, so those cases remain a server/
operational reconciliation task. No endpoint, sheet layout or backend deployment
change is required for the implemented browser hook.

## Consent and privacy design

- Basic opt-in is applied consistently, without guessing visitors' province from
  their IP address. Optional Google tags do not load before a choice.
- Analytics and advertising measurement are separate choices, initially off.
  Accept and reject have equal prominence in the fixed non-modal banner.
  There is no consent wall, focus trap or extra enquiry checkbox.
- English/French controls and a permanent footer **Cookie choices** button let
  visitors review or withdraw their choices. The preference record contains only
  a version, two booleans and an expiry; it expires after 180 days. No visitor ID
  or form contents are stored with it. Blocked storage does not break forms.
- GPC disables advertising measurement even when a stored choice previously
  allowed it. Analytics remains a separate explicit choice.
- Advertising personalization stays denied. Analytics Google Signals and ad
  personalization signals are disabled in the configured GA4 route.
- Rejection/withdrawal stops this module's new business events, updates Google's
  consent state, disables the configured GA4 destination, and expires accessible
  first-party GA/Ads cookies for withdrawn purposes. Reloading unloads any Google
  code that had already been accepted; withdrawal does not erase previously
  collected data or cancel already in-flight requests. No forced reload discards
  an unfinished enquiry.
- A free enquiry and the existing terms/privacy acknowledgement are separate
  from tracking consent. Refusing tracking does not prevent submission.

Event parameters are built from an allowlist: a published canonical page path,
generic site title, page category, known platform enum, fixed CTA location,
constant form ID or contact-method enum. Ads conversions also include the supplied
snippet's fixed `value: 1` and `currency: 'CAD'`, plus a random transaction ID.
This is a nominal lead value, not a payment, quote amount or removal result.
The code never serializes FormData into
analytics, reads a link's displayed text for analytics, or forwards contact
destinations, selected-plan text, prices, review count, review text, email, name,
business name or profile URLs. No enquiry amount is reported as revenue.

Page location uses the published canonical URL with no visitor query/hash;
page_referrer is empty. Unknown query parameters, arbitrary fragments and 404s
disable optional Google collection, leaving the actual address and essential
form process untouched. Valid-format Google advertising click parameters
(`gclid`, `dclid`, `gbraid`, `wbraid`, `gad_source`, `gad_campaignid`), Tag Assistant's
`_dbg=1` or a 10–16 digit `gtm_debug` timestamp, and actual
published in-page anchors are eligible. **UTM-tagged or other non-allowlisted
visits are intentionally suppressed** rather than risk leaking URL contents.
Review this privacy/attribution trade-off before adding campaign parameters;
never broadly allow visitor-supplied values. Attribution must be verified in the
actual accounts, particularly with canonical URL sanitization.

Google can still process IP/device identifiers as part of consented tag
operation. “No form contents in event parameters” does not mean that optional
analytics is anonymous or exempt from applicable privacy requirements.

## Configure actual destinations

1. Obtain the brand's real GA4 web-stream Measurement ID from its Analytics
   account. Before adding it to `measurement-config.js`, disable Enhanced
   Measurement automatic form interactions, outbound-click capture, site search
   and history/page-change capture (or disable Enhanced Measurement entirely).
   This module owns the manual event route; do not create a second GA4 or GTM
   event implementation for the same actions. Review connected destinations too.
   Review the public privacy notice and consent wording for that actual setup;
   version any necessary policy update without rewriting archived releases.
2. Replace only `ga4MeasurementId: null` with the real public G- ID. Never put
   passwords, API tokens or service-account credentials in browser files.
3. The supplied **Submit lead form (1)** action in account AW-18449308865 is
   configured using label `EVurCIn11LQdEMG5qN1E`. Check that this is the intended
   ReviewRemoval action in Google Ads; no new account or action is needed.
4. `googleAdsLeadConversionLabel` contains that real label. The existing account
   ID is retained and one Google loader serves both configured destinations.
5. Keep automatic/enhanced user-provided-data collection and enhanced conversions
   disabled unless separately reviewed and intentionally implemented with valid
   consent. This implementation does not send or hash user-provided data.
6. Set the confirmed lead action's count to **One** as appropriate for lead
   acquisition. The event sends CAD $1, matching the supplied snippet. Review this
   nominal lead valuation in Ads before using value-based bidding; no removal
   quote or payment amount is sent.
7. Choose exactly one primary Ads lead route: the native conversion label **or**
   a linked GA4 generate_lead import. Do not make both primary for the same lead.
   If retaining both for comparison, keep the duplicate route secondary and
   exclude it from campaign bidding goals. CTA, form-start and contact clicks
   remain secondary/observation signals. GA4 needs only generate_lead marked as
   the relevant key event, rather than every funnel interaction.
8. Test with Tag Assistant, GA4 Realtime/DebugView and the actual Ads action before
   declaring account reporting operational. The local tests stub destinations;
   they cannot verify account ownership, connected-tag settings or attribution.
   In Tag Assistant, open the homepage, scroll to **Cookie choices** and grant
   advertising measurement for your test browser, then retry the connection if
   needed. The supported `_dbg=1` and numeric `gtm_debug` values no longer prevent
   initialization. Unknown query parameters remain blocked. If the debugger uses
   a different value, disable **Include debug signal in the URL** or use the
   Chrome extension; do not weaken the URL filter broadly. Google documents these
   options in its [Tag Assistant connection guidance](https://support.google.com/tagassistant/answer/10039345?hl=en).

No GTM container is required. If GTM is introduced later, migrate ownership of
events deliberately; do not layer duplicate GA4/Ads tags on top of this route.

## Files and local verification

- `measurement-config.js`: existing Ads ID, supplied lead conversion label and
  disabled GA4 destination.
- `measurement.js`, `measurement.css`: consent controls and safe event routes.
- `script.js`: the explicit-success lead hook; the submission integration is
  otherwise unchanged.
- All 32 root/blog HTML documents: replace the repeated direct Google tag with
  one shared consent-controlled bootstrap, including on policy and 404 pages.
  This measurement change does not rewrite their visible service/article copy.
- `install-measurement.cjs`, `set-live-domain.cjs`, `build-legal-pages.cjs`:
  repeatable migration and builder integration.
- `measurement-check.cjs`, `seo-audit.cjs`, `launch-check.cjs`: measurement,
  duplicate-tag and rebuild checks. `_config.yml` excludes local tooling/docs.
- `MEASUREMENT-SETUP.md`: audit, account setup and verification instructions.

Local verification on November 1, 2026 passed `measurement-check.cjs`,
`homepage-check.cjs`, `seo-audit.cjs`, `site-check.cjs`,
`google-focus-check.cjs` and `launch-check.cjs`. The browser tests intercept
Google requests and simulate backend responses: no real lead was submitted and
no live Analytics or Ads receipt was asserted. They verify the success/error
contract and event parameters, not actual account attribution or reporting.
There is no package/build command in this static site's repository; the launch
check builds and checks repeatability in a temporary directory.

## Simple verification checklist

- [ ] Fresh browser: no Google loader/collect request before optional consent.
- [ ] Reject: no custom Google events; the assessment form still works.
- [ ] Analytics only: one manual page view, no Ads destination initialization.
- [ ] Advertising only: no GA4 funnel events; only a configured, confirmed Ads
      lead can become a conversion. Missing label means no conversion call.
- [ ] Both: exactly one Google loader and one page view per document.
- [ ] Hero/header/pricing/footer quote links produce the correct fixed location.
- [ ] Focus does not start a form; first user input counts once.
- [ ] Invalid input, network error, non-JSON response and result:error produce no
      lead conversion; a later confirmed retry produces one.
- [ ] Explicit saved success, including notification_sent:false, produces one
      generate_lead and at most one configured native Ads conversion.
- [ ] With the current Ads-only configuration, Tag Assistant shows one conversion
      to `AW-18449308865/EVurCIn11LQdEMG5qN1E`, value `1`, currency `CAD` and a random
      transaction ID after confirmed success. No GA4 event is sent without a G- ID.
- [ ] Inspect every event parameter: no names, email, review text, profile URLs,
      contact destinations, free-text fields or visitor query/hash.
- [ ] Unknown query/hash visits suppress optional collection and retain their
      address and working form. Verify legitimate paid campaign attribution.
- [ ] GPC keeps advertising off; choices survive reload, expire, and remain usable
      when browser storage is blocked.
- [ ] Withdrawal stops new custom events and reload starts with the saved denial.
- [ ] Future email/phone links send only an intent event, never their destination.
- [ ] Test the French preference text and keyboard/focus flow.
- [ ] Check Tag Assistant/account goals for duplicate imports or automatic form
      conversions; do not infer success solely from a visible success message.

Local commands:

```text
node measurement-check.cjs
node homepage-check.cjs
node seo-audit.cjs
node site-check.cjs
node google-focus-check.cjs
node launch-check.cjs
```

For consented local verification without a GA4 ID, inspect:

```js
ReviewRemovalMeasurement.status()
ReviewRemovalMeasurement.recentEvents()
```

The latter is an in-memory diagnostic log, capped at 30 safe events. It reports
whether each event had a GA4 route; it is not proof that Google received it.

## Build, hosting and limitations

`node install-measurement.cjs` migrates current pages from the direct legacy
loader to one shared bootstrap. The domain builder and Removal legal-page
builder preserve the bootstrap on rebuild. Every published HTML page, including
the 404, is covered. Tests/docs/installer are excluded from publication; config,
runtime JS and CSS are public assets. Existing form field names, terms version,
privacy snapshot, backend URL and backend source remain unchanged.

Cloudflare's injected RUM is an account-level integration outside these source
files. Review its actual metrics and privacy settings separately; if your
assessment requires opt-in for that processing, disable automatic injection or
integrate it with the consent policy in the hosting account. No Cloudflare account
change was made or claimed. Security/hosting cookies and server logs are also
distinct from this module's optional Google measurement controls.

This is a conservative consent implementation, not a certification of every
Canadian privacy obligation or of third-party account settings. Its basic
opt-in approach avoids assuming that the same opt-out treatment is appropriate
for every Canadian visitor. No live enquiry or real Google collection is needed
for the automated verification.

Primary references checked November 1, 2026:

- [Google: basic versus advanced consent mode](https://developers.google.com/tag-platform/security/concepts/consent-mode)
- [Google: consent implementation and updates](https://developers.google.com/tag-platform/security/guides/consent)
- [Google: route events to explicit destinations](https://developers.google.com/tag-platform/gtagjs/routing)
- [Google: conversion IDs, labels and transaction IDs](https://support.google.com/tagmanager/answer/6105160?hl=en)
- [Google: duplicate tags and primary/secondary conversion troubleshooting](https://support.google.com/google-ads/answer/9148089?hl=en)
- [Canada OPC: behavioural advertising and meaningful choice](https://www.priv.gc.ca/en/privacy-topics/technology/online-privacy-tracking-cookies/tracking-and-ads/bg_ba_1206/)
- [Quebec CAI: consent and default privacy settings](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/sujets-et-domaines-dinteret/interfaces-truquees)
- [Cloudflare: injected RUM beacon](https://developers.cloudflare.com/speed/observatory/rum-beacon/)


## Lead-record traffic source ? November 7, 2026

`script.js` now adds a whitelisted `traffic_source` enum to the existing quote
payload. The prepared ReviewRemoval backend maps it to a fixed label in column
M (Traffic Source) and the owner email. This private lead-record attribute is
not added to GA4/Ads event parameters. Existing measurement tags, destinations,
referrer redaction, URL guard and confirmed-submission conversion timing are
unchanged. UTM-tagged visits can receive a coarse lead label after appropriate
consent without enabling the Google collection that the existing URL guard
suppresses. The label is not a replacement for account-level Ads attribution.

Before a measurement choice the form can read its current landing context.
Storage requires advertising consent for paid sources or analytics consent for
other sources. The 30-minute same-tab record holds the source, its expiry and
the external referring hostname when supplied. A relevant opt-out or Global
Privacy Control suppresses both the category and hostname.

Run `node lead-source-check.cjs` and the existing security/measurement checks.
Activation requires adding Traffic Source in M1 and updating the SAME separate
ReviewRemoval Apps Script deployment; see FORM-SETUP.md for exact steps.
No live submission, analytics collection or Apps Script deployment was performed.

Primary references: [Google campaign/source definitions](https://support.google.com/analytics/answer/11242841?hl=en),
[Google Ads auto-tagging](https://support.google.com/google-ads/answer/3095550?hl=en),
[document.referrer](https://developer.mozilla.org/en-US/docs/Web/API/Document/referrer),
and [sessionStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage).
