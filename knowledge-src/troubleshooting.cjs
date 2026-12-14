module.exports = [
  {
    slug: "google-review-reply-button-missing",
    title: "Why is the Reply button missing from my Google reviews?",
    answer: "First check whether you are managing the correct verified profile. Anyone can read public reviews, but the business reply control needs an authorised account and a verified listing.",
    sections: [
      ["A quick comparison with another manager","Open the affected location in the account that normally manages it. Ask another authorised manager to open the same review using their own account. If they see Reply and you do not, an owner should check your access for that specific location."],
      ["When neither manager sees the control","Look for a verification request on the profile and confirm the review belongs to the same business and branch. Follow [the verification method offered](google-business-profile-verification-option-missing.html) for that profile. Record the public review link, location and account role if the verified business still cannot reply."]
    ],
    sources: [
      ["Google’s guide to reading and replying to reviews","https://support.google.com/business/answer/3474050?hl=en"],
      ["Google’s Business Profile verification guide","https://support.google.com/business/answer/7107242?hl=en"],
      ["Google’s Business Profile access and permissions guide","https://support.google.com/business/answer/3403100?hl=en"]
    ],
    visual: ["Public view","Manager controls"]
  },
  {
    slug: "another-account-owns-my-google-profile",
    title: "Google says another account owns my profile. How do I get access?",
    answer: "If the correct listing is already claimed, use Google’s ownership request process for the existing profile. First check whether a colleague or former manager still has authorised access.",
    sections: [
      ["Find out who can invite you","Search for the business by name and street address. Compare the public listing with old customer review links. An existing owner who recognises the listing can [invite your account directly](delegate-google-review-report-without-password.html). Ask for manager access if your responsibility is handling reviews."],
      ["If the current owner is unavailable","Use Google’s ownership instructions for your business type. A storefront and a service-area business can have different routes. Retain the request confirmation and follow the options Google offers. Creating another listing can split future customer feedback and complicate ownership recovery."]
    ],
    sources: [
      ["Google’s guide to requesting Business Profile ownership","https://support.google.com/business/answer/4566671?hl=en"],
      ["Google’s Business Profile access and permissions guide","https://support.google.com/business/answer/3403100?hl=en"],
      ["Google’s guide to duplicate profiles and ownership issues","https://support.google.com/business/answer/12756178?hl=en"]
    ],
    visual: ["Existing profile","Ownership request"]
  },
  {
    slug: "google-business-reply-pending-or-rejected",
    title: "Why is my posted business reply still invisible on Google?",
    answer: "Google checks business replies before publication. A delayed reply, an explicit request to edit and a reply posted to the wrong branch require different actions.",
    sections: [
      ["Check the exact review from the manager account","Open the correct location and customer review. If Google asks for an edit, inspect the draft for private information, personal attacks or irrelevant content. [Rewrite the reply](can-business-change-own-google-review-reply.html) around the customer’s concern and [keep account-specific details in a private support channel](contact-google-reviewer-privately.html)."],
      ["Allow for the reply review period","Google says checks usually take up to ten minutes, but can take up to 30 days. This is a window for the business’s reply, not the customer’s review or a removal request. Save the submission date, current status and review link if a reply remains unresolved."]
    ],
    sources: [
      ["Google’s guide to reading and replying to reviews","https://support.google.com/business/answer/3474050?hl=en"]
    ],
    visual: ["Pending reply","Edit requested"]
  },
  {
    slug: "google-business-review-notifications-stopped",
    title: "New Google reviews are visible. Why did the email alerts stop?",
    answer: "A published review and an email notification are separate. If new reviews are visible on the correct profile, start with notification delivery and the signed-in manager account.",
    sections: [
      ["Separate a missing email from a missing review","Record a visible new review and its date. In the Google account that should receive alerts, open the correct Business Profile in Search and inspect its notification settings. See whether another manager received the same alert. Their preferences may differ from yours."],
      ["Trace where the alert stopped","Look for the notice among Business Profile notifications in Maps, then check the recipient mailbox’s filters and spam folder. If no one sees a new review publicly, the problem is different. Investigate [the contribution’s status](review-visible-to-author-marked-not-posted.html) before changing mailbox settings."]
    ],
    sources: [
      ["Google’s Business Profile notification settings","https://support.google.com/business/answer/7198436?hl=en"],
      ["Google’s Business Profile access and permissions guide","https://support.google.com/business/answer/3403100?hl=en"]
    ],
    visual: ["Public review","Email delivery"]
  },
  {
    slug: "google-profile-cannot-receive-new-reviews-warning",
    title: "Why is there a review warning on my Google Business Profile?",
    answer: "Google can apply a profile-wide restriction for fake engagement. A warning, suspended new reviews or temporarily unpublished reviews can concern the profile as a whole.",
    sections: [
      ["Match the warning to the owner’s notice","Capture the public banner and check the owner’s email for a restriction notice identifying that profile. Verify the branch and the nature of the restriction. A single absent review or a missing email alert, without that evidence, is insufficient to diagnose a profile-wide penalty."],
      ["Respond to the decision described in the notice","Check how invitations were sent, including any incentives or [selective requests](review-gating-surveys.html). If the business believes the restriction was applied in error, use Google’s profile-restriction appeal route and explain what the records show. A report about an individual review addresses a different decision."]
    ],
    sources: [
      ["Google’s explanation of fake engagement restrictions","https://support.google.com/business/answer/14114287?hl=en"],
      ["Google Maps policy on prohibited and restricted content","https://support.google.com/contributionpolicy/answer/7400114?hl=en"],
      ["Google’s guide to missing or delayed reviews","https://support.google.com/business/answer/10313341?hl=en"]
    ],
    visual: ["Public warning","Profile restriction"]
  },
  {
    slug: "school-profile-reviews-disabled-google-maps",
    title: "Why did Google disable reviews for our school?",
    answer: "Google disables ratings and reviews on profiles primarily categorised as general education institutions serving students aged 6 to 18. Older reviews on affected listings are removed as part of that policy.",
    sections: [
      ["Check what type of institution the profile describes","Google lists universities, [daycare centres](report-google-reviews-child-care-centres.html) and swim schools among examples outside this particular change. Confirm the organisation’s actual activity, ages served and primary category. A youth swimming program and a general education school have different eligibility even if they use the same building."],
      ["If the category appears wrong","Record the Maps URL, existing category and a public page that accurately describes the institution. Pursue a factual category correction if appropriate. If the category and age group fit the restriction, issuing a fresh review link will not restore review collection."]
    ],
    sources: [
      ["Google’s guide to missing or delayed reviews","https://support.google.com/business/answer/10313341?hl=en"],
      ["Google’s rules for representing businesses on Maps","https://support.google.com/business/answer/3038177?hl=en"]
    ],
    visual: ["School category","Age group"]
  },
  {
    slug: "customer-cannot-submit-review-older-phone",
    title: "The Google review form fails on one customer’s phone. What should we check?",
    answer: "Determine whether the problem follows the device, the account or the business listing. Google identifies outdated Maps software as one possible reason a customer cannot leave a review.",
    sections: [
      ["Test the invitation without posting","Open the same invitation on a current phone or in a signed-in desktop browser and verify the branch. Reaching its review composer is sufficient for the comparison. A staff member should not create a test rating for their employer."],
      ["Use the result to narrow the problem","If only the older device fails to open the composer, suggest updating Maps and confirming the intended Google account. If the same listing offers no review control across devices, check its category, open or closed status and [any posting restriction](google-profile-cannot-receive-new-reviews-warning.html) before replacing the invitation."]
    ],
    sources: [
      ["Google’s guide to missing or delayed reviews","https://support.google.com/business/answer/10313341?hl=en"],
      ["Google Maps Help on ratings and written reviews","https://support.google.com/maps/answer/6230175?hl=en"],
      ["Google’s instructions for review links and QR codes","https://support.google.com/business/answer/16816815?hl=en"]
    ],
    visual: ["Device test","Listing test"]
  },
  {
    slug: "google-reviews-missing-after-profile-merge",
    title: "Why do review counts look wrong after Google merges two listings?",
    answer: "Google says reviews from both profiles may take a few days to appear after a merge. First establish whether the two profiles actually represented the same place.",
    sections: [
      ["Verify the identity behind both old links","Compare the names, addresses and signage associated with the original listings. An old spelling and a duplicate pin for the same shop point to a different diagnosis from two eligible businesses sharing a building. Save both old Maps links and the surviving one."],
      ["Choose the next step based on the match","For a legitimate merge, compare the combined public listing again after the documented delay and keep [dated counts](february-2025-review-count-display.html). If Google combined two distinct eligible businesses, use the duplicate-status support route and include identifying evidence for each. A combined count is not proof the merge was correct."]
    ],
    sources: [
      ["Google’s guide to missing or delayed reviews","https://support.google.com/business/answer/10313341?hl=en"],
      ["Google’s guide to duplicate profiles and ownership issues","https://support.google.com/business/answer/12756178?hl=en"]
    ],
    visual: ["Merge date","Location identity"]
  },
  {
    slug: "google-review-widget-place-id-not-found",
    title: "Why does our Google review widget return a place ID error?",
    answer: "If a Places-powered widget returns NOT_FOUND for a stored place ID, check whether that identifier is obsolete. Places can receive a new ID after a move or a Google Maps database update.",
    sections: [
      ["Verify what actually failed","Record the endpoint and the exact status from the widget’s error log without exposing an API key. An empty set of visible reviews after a successful lookup is different from a place lookup that failed. Compare the public business name and street address with [the location configured in the widget](website-widget-shows-only-five-google-reviews.html)."],
      ["Refresh the identifier and test the right branch","Google recommends refreshing IDs more than 12 months old. If the ID is obsolete, the developer can repeat the original place lookup and confirm the returned location before updating the widget. Finding the business again under a different ID does not mean its customers’ reviews were deleted."]
    ],
    sources: [
      ["Google Maps Platform guidance on obsolete place IDs","https://developers.google.com/maps/documentation/places/web-service/place-id"],
      ["Google Places API field reference","https://developers.google.com/maps/documentation/places/web-service/reference/rest/v1/places"]
    ],
    visual: ["Stored place ID","Current location"]
  },
  {
    slug: "google-review-qr-code-opens-wrong-branch",
    title: "Our printed review QR code opens the wrong branch. How do we fix it?",
    answer: "Scan the actual printed code and compare its destination with a fresh review link from the intended Business Profile. This separates a print or link mix-up from a problem with the listing itself.",
    sections: [
      ["Compare two destinations side by side","Take a leaflet from the affected location, scan it and record the displayed address. Open Get more reviews from the correct managed location and test that link on the same phone. Matching names are common across branches, so use the street address as the deciding check."],
      ["Fix the source before the next print run","If only the leaflet opens the wrong branch, replace the artwork and audit matching counter cards, receipts and emails. If Google’s fresh link itself leads to a different place, inspect both profiles for [a duplicate or merge](google-reviews-missing-after-profile-merge.html) and collect both listing URLs for support."]
    ],
    sources: [
      ["Google’s instructions for review links and QR codes","https://support.google.com/business/answer/16816815?hl=en"],
      ["Google’s guide to duplicate profiles and ownership issues","https://support.google.com/business/answer/12756178?hl=en"]
    ],
    visual: ["Printed code","Branch address"]
  },
  {
    slug: "why-google-review-filter-hides-comments",
    title: "Why can I see a Google review by direct link but not under a service filter?",
    answer: "A service-aspect filter shows a subset of reviews. An existing public review can lack a feedback tag for price, quality or another specific aspect.",
    sections: [
      ["Perform a two-view check","Open [the direct review link](copy-link-to-specific-google-review.html) and note the business and branch. Then open the unfiltered review list for that same location. Clear a selected service aspect or search phrase before looking again. If the contribution is visible directly, preserve its link while comparing the views."],
      ["Why the text and the tag can disagree","Someone can write “good price” without rating the price aspect separately. Older entries may also lack aspect feedback. Treat the aspect filter as a subset chosen from structured customer responses. A failure to appear under a filter does not establish removal."]
    ],
    sources: [
      ["Google’s guide to service ratings and job types","https://support.google.com/business/answer/9950987?hl=en"],
      ["Google’s guide to reading and replying to reviews","https://support.google.com/business/answer/3474050?hl=en"]
    ],
    visual: ["Aspect selected","All reviews"]
  },
  {
    slug: "google-review-translation-different-wording",
    title: "Why does the same Google review read differently in English and French?",
    answer: "The language shown to a reader can differ from the language the customer wrote. Identify the original wording before treating two screenshots as evidence of an edit or a different allegation.",
    sections: [
      ["Compare a stable link under both language settings","Save the review’s direct link, author display name and current rating. Google’s desktop instructions allow changing the Google Account language and reloading Maps. Compare the same contribution in both views, including any translation label. Keep both captures with the language identified."],
      ["Use the original when a phrase changes the meaning","For a dispute about a threat, quotation or technical term, record the original phrase separately from [your translation](translate-evidence-bilingual-google-review-appeal.html). A developer using the Places API can distinguish originalText and localised text. If original wording is unavailable, mark that uncertainty instead of guessing which language was written first."]
    ],
    sources: [
      ["Google Maps Help on ratings and written reviews","https://support.google.com/maps/answer/6230175?hl=en"],
      ["Google Places API field reference","https://developers.google.com/maps/documentation/places/web-service/reference/rest/v1/places"]
    ],
    visual: ["Original words","Translated display"]
  },
  {
    slug: "website-widget-shows-only-five-google-reviews",
    title: "Why does my website show five Google reviews when Maps has dozens?",
    answer: "Some website widgets use the public Places API. Its review field returns up to five relevance-sorted entries even when the place has many more ratings.",
    sections: [
      ["Check the widget’s data source first","Ask the supplier which Google service feeds the widget and compare its location identifier with the business on Maps. If it uses the Places review field, five displayed items are consistent with that endpoint. Its total user-rating count is a separate field that also includes [star-only ratings](rating-without-text-google-business.html)."],
      ["If it uses another source","Other plugins may use an authorised Business Profile connection, manual selections or their own display limit. Inspect those settings before opening a missing-review case. A widget’s omission alone tells you nothing about whether a given review remains on Maps."]
    ],
    sources: [
      ["Google Places API field reference","https://developers.google.com/maps/documentation/places/web-service/reference/rest/v1/places"],
      ["Google Business Profile API review-list reference","https://developers.google.com/my-business/reference/rest/v4/accounts.locations.reviews/list"]
    ],
    visual: ["Places sample","Public rating count"]
  },
  {
    slug: "google-business-review-export-first-page-only",
    title: "Why does our Google Business Profile export stop at 50 reviews?",
    answer: "Google’s authorised Business Profile review-list endpoint accepts a maximum page size of 50. If more results are available, the application must request subsequent pages using the returned token.",
    sections: [
      ["Inspect the first response","Ask the developer to compare the number of review objects with totalReviewCount and see whether nextPageToken is present. For a verified location with 120 ratings, one batch of 50 does not establish that 70 were removed. Also check that the export covers [ratings without written text](google-reviews-without-text-data-study.html)."],
      ["Reconcile results by location and review identifier","Retrieve subsequent pages for the same location and count unique review identifiers. In a notice dated 17 June 2026, Google documented an occasional inconsistency that can omit records after the first page. If an export falls short despite following every token, record the endpoint, time and mismatch before interpreting it as a public removal."]
    ],
    sources: [
      ["Google Business Profile API review-list reference","https://developers.google.com/my-business/reference/rest/v4/accounts.locations.reviews/list"],
      ["Google’s documented review-list pagination issue","https://developers.google.com/my-business/content/known-issues"]
    ],
    visual: ["First page","Next page token"]
  },
  {
    slug: "google-rating-unchanged-after-five-star-review",
    title: "A five-star review appeared. Why hasn’t the Google score changed?",
    answer: "Google says the published score can take up to two weeks to update after a review. Even after recalculation, a single rating may make only a small difference to a large average.",
    sections: [
      ["Estimate the size of the change","Suppose 100 ratings total 420 stars, giving an exact average of 4.2. One more five-star rating makes the average 425 divided by 101, about 4.208. At one decimal place those two values look the same. This is a worked example, not a reconstruction of your listing."],
      ["Track the review and score separately","Record the Maps URL, the new rating’s visible date, the total count and the displayed score. Check the same listing again after the score-update window. If [the review itself is missing](google-reviews-not-showing.html), investigate publication separately rather than using the displayed average to decide what happened."]
    ],
    sources: [
      ["Google’s explanation of local review scores","https://support.google.com/business/answer/4801187?hl=en"]
    ],
    visual: ["New rating","Score movement"]
  },
  {
    slug: "review-visible-to-author-marked-not-posted",
    title: "Why does my Google review say “Not posted” or “Private”?",
    answer: "Google can retain a removed or rejected contribution in the contributor’s own Maps profile with a status label. Being able to read your own copy does not establish public publication.",
    sections: [
      ["Read the notice on the exact contribution","While signed into the posting account, locate the review and record the displayed status and any reason Google provides. Then check the same listing as an ordinary visitor. Note the date and location for both views and avoid sharing private account screens publicly."],
      ["Separate one rejected post from an account restriction","If the notice concerns one contribution, use [the editing or appeal options](appeal-google-maps-own-review-vs-business.html) Google offers there. If several contributions are affected and you received a feature-access restriction, follow the account-level notice instead. An owner reporting a public review cannot resolve the author’s account restriction."]
    ],
    sources: [
      ["Google Maps Help on removed and rejected contributions","https://support.google.com/contributionpolicy/answer/13780397?hl=en"],
      ["Google Maps Help on ratings and written reviews","https://support.google.com/maps/answer/6230175?hl=en"]
    ],
    visual: ["Contributor status","Public listing"]
  },
  {
    slug: "google-business-profile-verification-option-missing",
    title: "My profile needs verification to answer reviews. Where is the postcard option?",
    answer: "Google determines the verification options available for each profile. A colleague’s postcard or phone option at another branch does not mean your listing can use the same method.",
    sections: [
      ["Read the options for this branch","Use the account that manages the business and confirm the location. Check what Google offers in the verification prompt. If phone verification is available, someone must be able to answer at the business number. A phone tree can prevent a verification call from reaching the right person."],
      ["If the available method cannot be completed","Identify the specific obstacle, such as a verification email sent to an inaccessible address or a camera requirement for video. Follow Google’s instructions for the methods offered and use verification support if needed. Never send a verification code to someone who offers to fix review access."]
    ],
    sources: [
      ["Google’s Business Profile verification guide","https://support.google.com/business/answer/7107242?hl=en"],
      ["Google’s guide to reading and replying to reviews","https://support.google.com/business/answer/3474050?hl=en"]
    ],
    visual: ["Available method","Verified location"]
  },
  {
    slug: "maps-customer-photo-update-missing-on-desktop",
    title: "Why can I see a customer photo on desktop but not their update or reply control?",
    answer: "A photo from a customer update can appear in the photo gallery on desktop. Google documents the full visitor update and its reply controls in the Maps mobile app.",
    sections: [
      ["Find the contribution in the app","In the managing account, select the business in Maps, open its profile and look under Updates, then By visitors. Compare the photo and accompanying text with the image you saw on desktop. A photo-only contribution can be a visitor update even if there is no written review."],
      ["Use the control for the right contribution","Reply from the update when that is the conversation you intend to join. If the image is attached to an actual review instead, open that review. For inappropriate imagery, identify [the specific photo](report-google-review-photo.html) when reporting it so a separate, otherwise legitimate review is not confused with the image."]
    ],
    sources: [
      ["Google’s guide to customer photo updates","https://support.google.com/business/answer/9867764?hl=en"],
      ["Google’s guide to reading and replying to reviews","https://support.google.com/business/answer/3474050?hl=en"]
    ],
    visual: ["Desktop gallery","Visitor update"]
  },
  {
    slug: "google-review-link-says-business-permanently-closed",
    title: "Customers open our review link and see “Permanently closed.” What now?",
    answer: "Identify whether the link points to an old location or the current business incorrectly marked closed. Google does not accept new reviews for a permanently closed business.",
    sections: [
      ["If the current operating location is marked closed","Compare the public listing’s address and name with the verified profile you manage. If this is the same business reopening at the same location, Google’s reopening instructions use Edit profile, then Hours. Check the public status and the review link again after the update."],
      ["If the code points to a former place","Check the profile for the business now operating before replacing the link on receipts and emails. Google treats some closures connected to a move or name change differently. Follow its [relocation and review-transfer guidance](google-review-removal-relocation-old-address.html) for those circumstances instead of reopening an old pin simply to collect ratings."]
    ],
    sources: [
      ["Google’s guidance on moving reviews between profiles","https://support.google.com/business/answer/3098204?hl=en"],
      ["Google’s instructions for reopening a Business Profile","https://support.google.com/business/answer/15300571?hl=en"],
      ["Google’s instructions for review links and QR codes","https://support.google.com/business/answer/16816815?hl=en"]
    ],
    visual: ["Old address","Operating location"]
  }
];
