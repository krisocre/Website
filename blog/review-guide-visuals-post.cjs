const { articles: caseGuides } = require('./case-guides-post.cjs');
const visuals = {
  "google-reviews-without-text-data-study": {
    "category": "Research / Review text",
    "headline": "Stars without words",
    "left": [
      "Ratings without text",
      "43.2%",
      "Of 516,281 cleaned review records"
    ],
    "right": [
      "Why it matters",
      "",
      "A text-only filter omits ratings that still affect the sample."
    ],
    "caption": "Historical Google Local archive for Alaska. The share describes stored text in that dataset."
  },
  "google-review-removal-local-ranking-study": {
    "category": "Research / Local rankings",
    "headline": "High stars, different visibility",
    "left": [
      "Search appearances",
      "538 of 852",
      "Listings rated 4.8–5.0 were absent from sampled top-20 results."
    ],
    "right": [
      "What was measured",
      "",
      "A U.S. search snapshot. It tracked visibility, with no removal experiment."
    ],
    "caption": "A higher average rating and a higher Maps position are two different outcomes."
  },
  "google-review-removal-time-data": {
    "category": "Research / Moderation timing",
    "headline": "What a median leaves out",
    "left": [
      "Source audit",
      "2,800",
      "Published Google Maps legal-notice data cells examined"
    ],
    "right": [
      "Read the time correctly",
      "",
      "A median describes the middle. Cases in the slower half can take longer."
    ],
    "caption": "The source covers EU-focused legal notices. Its medians cannot set a deadline for a Canadian Business Profile report."
  },
  "google-review-removal-appeals-data": {
    "category": "Research / Appeals",
    "headline": "Two different kinds of appeal",
    "left": [
      "After a review is removed",
      "Restore",
      "The review author may challenge a removal."
    ],
    "right": [
      "After a report is declined",
      "Remove",
      "An eligible business appeal asks Google to reconsider leaving the review up."
    ],
    "caption": "The study separates the two appeal directions so a pooled reversal rate is easier to interpret."
  },
  "google-review-risk-score-denominator-study": {
    "category": "Research / Review sets",
    "headline": "Which reviews were counted?",
    "left": [
      "Source statistic",
      "93.4%",
      "Five-star share within the deleted-review set"
    ],
    "right": [
      "Whole profile",
      "",
      "The same deleted share can come from very different original star distributions."
    ],
    "caption": "The percentage applies to a source subset. The full profile needs its own denominator."
  },
  "google-review-removal-denominator-audit": {
    "category": "Research / Enforcement data",
    "headline": "15.4% of what?",
    "left": [
      "Google’s 2025 report",
      "15.4%",
      "Fake-or-misleading removals as a share of all contributed reviews"
    ],
    "right": [
      "How to quote it",
      "",
      "Name the full contribution base when you use the percentage."
    ],
    "caption": "The denominator is all contributed reviews. This number describes enforcement at scale."
  },
  "google-review-removal-rating-impact-study": {
    "category": "Research / Star averages",
    "headline": "One star, two possible effects",
    "left": [
      "20 ratings • exact 4.4",
      "4.58",
      "Illustrative average after removing one one-star rating"
    ],
    "right": [
      "100 ratings • exact 4.4",
      "4.43",
      "Illustrative average after removing one one-star rating"
    ],
    "caption": "The examples fix the exact starting average at 4.4. A displayed 4.4 can hide more than one exact starting value."
  },
  "google-review-moderation-2019-2025": {
    "category": "Research / Google Maps",
    "headline": "What Google counts at scale",
    "left": [
      "2025 published figure",
      "292M+",
      "Policy-violating reviews blocked or removed"
    ],
    "right": [
      "What the total includes",
      "",
      "Intervention can occur before a review is published or after it appears."
    ],
    "caption": "Google’s worldwide total combines reviews blocked and removed. It does not give the success rate of merchant reports."
  },
  "canadian-tourism-google-reviews-2023": {
    "category": "Research / Canadian tourism",
    "headline": "How tourism firms use reviews",
    "left": [
      "Tourism businesses",
      "63.8%",
      "Reported Google Reviews activity"
    ],
    "right": [
      "Across industries",
      "47.0%",
      "Reported Google Reviews activity"
    ],
    "caption": "ISED’s 2023 Canadian SME survey compares reported Google Reviews activity by sector."
  },
  "review-report-evidence-checklist": {
    "category": "Guide / Review evidence",
    "headline": "Build a report from facts",
    "left": [
      "Illustrative Google review",
      "★☆☆☆☆",
      "“I waited for an appointment at your other branch.”"
    ],
    "right": [
      "What to save",
      "",
      "Pair the exact review link with a public source that identifies the branch."
    ],
    "caption": "In this fictional example, the branch mentioned in the review gives you a specific detail to verify.",
    "checkpoint": {
      "before": "avoid",
      "heading": "Put the review and the proof side by side",
      "rows": [
        [
          "Review",
          "Save its exact public URL and the relevant wording."
        ],
        [
          "Evidence",
          "Choose a source that backs up the specific fact you want checked."
        ],
        [
          "Context",
          "Identify which rule applies and keep sensitive records private."
        ]
      ]
    }
  },
  "review-removal-questions-answered": {
    "category": "Guide / Removal questions",
    "headline": "What happens after you ask?",
    "left": [
      "First step",
      "Free assessment",
      "Tell us which Google review you want assessed and why."
    ],
    "right": [
      "If you decide to proceed",
      "Written scope",
      "Review the fees and the reporting work before you approve it."
    ],
    "caption": "The initial assessment is free. Review the written scope and success-fee terms before approving any work.",
    "checkpoint": {
      "before": "basics",
      "heading": "What you need at each step",
      "rows": [
        [
          "Assessment",
          "Send the public link and a short note describing the concern."
        ],
        [
          "Approval",
          "Read the proposed work and the fee for each review."
        ],
        [
          "Follow-up",
          "Keep the report status or decision with the exact review URL."
        ]
      ]
    }
  },
  "report-google-review-appeal": {
    "category": "Guide / Reporting status",
    "headline": "After Google reviews your report",
    "left": [
      "Example decision",
      "No violation found",
      "Save the decision and the original Google review link."
    ],
    "right": [
      "Check the next step",
      "Appeal eligible?",
      "Use the one-time appeal route if Google offers it for that review."
    ],
    "caption": "An appeal starts with an eligible case and evidence linked to the concern.",
    "checkpoint": {
      "before": "wait",
      "heading": "What the case status tells you",
      "rows": [
        [
          "Pending",
          "Keep the reference and check that case for updates."
        ],
        [
          "Reviewed",
          "Save the decision and check whether an appeal is offered."
        ],
        [
          "Escalated",
          "Keep the appeal reference and look for the decision email."
        ]
      ]
    }
  },
  "google-reviews-not-showing": {
    "category": "Guide / Missing reviews",
    "headline": "Submitted or publicly visible?",
    "left": [
      "Customer’s view",
      "★★★★★",
      "“I left this review yesterday.”"
    ],
    "right": [
      "Public listing",
      "Check the branch",
      "Look for the exact post on the intended Google Business Profile."
    ],
    "caption": "An illustrative five-star review. A submission screenshot and public visibility are separate observations.",
    "checkpoint": {
      "before": "reported",
      "heading": "Keep separate records of what you see",
      "rows": [
        [
          "Submitted",
          "Note the date and the profile the customer intended to review."
        ],
        [
          "Visible",
          "Check the exact post on the public profile for that branch."
        ],
        [
          "Decision",
          "If there is a case, record its explicit decision alongside the post."
        ]
      ]
    }
  }
};

const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

function reviewCover(slug) {
  const entry = require('../knowledge-src/catalogue.cjs').bySlug.get(slug);
  if (entry) return {file:'kc-'+slug+'.webp',alt:entry.visual.join(' ? ')};
  const guide = caseGuides.find(article => article.slug === slug);
  if (guide) return guide.leadCover;
  const visual = visuals[slug];
  if (!visual) return undefined;
  return {
    file: slug + '-lead.webp',
    alt: visual.headline + '. ' + [visual.left, visual.right].map(([label, value, detail]) =>
      label + '. ' + (value ? value + '. ' : '') + detail
    ).join(' '),
    caption: visual.caption
  };
}

function reviewLead(slug) {
  const cover = reviewCover(slug);
  if (!cover) return '';
  return `<figure class="review-visual-lead">
    <img src="assets/${cover.file}" width="1200" height="630" decoding="async" alt="${escape(cover.alt)}">
    <figcaption>${escape(cover.caption)}</figcaption>
  </figure>`;
}

function withReviewCheckpoint(slug, body) {
  const checkpoint = visuals[slug]?.checkpoint;
  if (!checkpoint) return body;
  const marker = '<h2 id="' + checkpoint.before + '">';
  if (!body.includes(marker)) throw new Error('Missing review checkpoint section for ' + slug);
  const rows = checkpoint.rows.map(([label, text]) => '<div><dt>' + escape(label) + '</dt><dd>' + escape(text) + '</dd></div>').join('');
  const panel = `<aside class="review-evidence-visual" aria-label="${escape(checkpoint.heading)}">
    <h3>${escape(checkpoint.heading)}</h3>
    <dl>${rows}</dl>
  </aside>`;
  return body.replace(marker, () => panel + '\n' + marker);
}

module.exports = { visuals, reviewCover, reviewLead, withReviewCheckpoint };
