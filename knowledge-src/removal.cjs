const report = ['Google Business Profile Help — report inappropriate reviews', 'https://support.google.com/business/answer/4596773?hl=en'];
const policy = ['Google Maps — prohibited and restricted content', 'https://support.google.com/contributionpolicy/answer/7400114?hl=en'];
const manage = ['Google Business Profile Help — manage reviews and replies', 'https://support.google.com/business/answer/3474050?hl=en'];
const contributor = ['Google Maps Help — edit or delete your own reviews and ratings', 'https://support.google.com/maps/answer/6230175?hl=en'];
const roles = ['Google Business Profile Help — manage owners and managers', 'https://support.google.com/business/answer/3403100?hl=en'];

function guide(slug, title, answer, visual, sections, sources) {
  return { slug, title, answer, visual, sections, sources };
}

module.exports = [
  guide('copy-link-to-specific-google-review', 'How do I get the exact Google review link for a removal request?',
    'Open the individual customer review, use its sharing control and copy the resulting link. Test the link before sending it, particularly when several businesses share a street address.',
    ['Listing link', 'Individual review link'], [
      ['Test what opens for the recipient', 'Google’s merchant instructions start in the profile’s Read reviews area. Use the sharing option on the customer’s review, then open the copied link in a fresh tab. Check the business, author display name and star rating. A link that opens a blank review composer is your customer invitation link and identifies no existing contribution.'],
      ['If the recipient still cannot find it', 'Include the public business name, branch address, approximate posting date and a short identifying excerpt. A listing link alone can lead to hundreds of reviews, and Google can present them in a different order to different visitors. If the review disappears, say when it was last visible. Keep private order information out of a link or shared screenshot.']
    ], [manage, report]),
  guide('delegate-google-review-report-without-password', 'How can someone help report a review without my Google password?',
    'An adviser can assess a public review from its link. If a colleague needs access to the managed profile, its owner can invite them through People and access using their own Google Account.',
    ['Public assessment', 'Managed profile access'], [
      ['Decide which part needs access', 'To discuss a possible violation, share the public contribution and a description of the issue. A reviewer of that evidence does not need the credentials for your business inbox. For a report your business wants to follow in the merchant tool, identify the authorized person who will submit it and retain access to the case.'],
      ['Give access to the right listing', 'An owner can select an individual account and an appropriate role. With a chain of stores, check the branch before sending an invitation. Full ownership is a consequential change, particularly for a short assignment. Agree who keeps the case correspondence and revisit the account’s access when the work ends.']
    ], [roles, report]),
  guide('report-google-maps-contributor-profile', 'When should a business report a Google Maps contributor profile?',
    'Use Google’s profile-reporting route for a concern about the contributor profile or its policy-violating activity. A problem confined to one review can be reported on that contribution.',
    ['Individual review', 'Contributor profile'], [
      ['Identify what a moderator should inspect', 'A single complaint about a delivery belongs with its review. A profile description that itself discloses someone’s private contact information is a different object. Open the public contributor profile from Maps and use the profile reporting option described for your device. Record what was visible and which part of the profile raised the issue.'],
      ['Keep a link for each affected contribution', 'If the same account posted several potentially abusive contributions, preserve their individual links and briefly describe the common behaviour. Do not assume that reporting a profile automatically removes every review the person has written. A history of critical reviews, without policy-violating content, is insufficient grounds to report the account.']
    ], [['Google Maps — report inappropriate user profiles', 'https://support.google.com/contributionpolicy/answer/9968060?hl=en'], report]),
  guide('remove-bought-positive-google-reviews', 'How do I clean up positive Google reviews a vendor purchased?',
    'Stop the arrangement, preserve the vendor’s records and identify any reviews you can reliably tie to it. Google prohibits purchased reviews regardless of the star rating.',
    ['Vendor records', 'Verified matches'], [
      ['Match evidence before selecting reviews', 'Look for an invoice, instruction or delivery list that connects the vendor’s work to particular contributions. If the contract simply promised more visibility, that alone cannot establish that every new five-star reviewer was paid. Set aside uncertain matches, including genuine customers who posted during the same period.'],
      ['Correct the collection practice as well as the listing', 'Report the specific reviews supported by the evidence and discontinue any request for fabricated engagement. Preserve what changed and when. If Google notifies the business of a profile restriction, use that notification’s appeal route to address the business-level decision. Purchasing replacement reviews or recruiting staff to offset removals would repeat the original problem.']
    ], [policy, report, ['Google Business Profile Help — fake engagement restrictions', 'https://support.google.com/business/answer/14114287?hl=en']]),
  guide('remove-business-profile-from-account-customer-reviews', 'Will removing a Business Profile from our account erase its customer reviews?',
    'No. Google says removing profile content and managers permanently deletes merchant content such as owner replies, while customer reviews remain. This can also cost the team its ability to manage the profile.',
    ['Merchant content', 'Customer reviews'], [
      ['Understand exactly what the control affects', 'Imagine a new manager wants to start over after several complaints and sees a control for removing profile content and managers. That action can erase helpful owner responses, photos and posts across the team. The listing can still appear in Maps or Search, and removing the business from an account does not reset its review history.'],
      ['Choose the narrower action', 'If a manager simply leaves the business, arrange a handover of their access. If an individual customer post may violate policy, keep the listing and report that contribution. If the business genuinely closed, use the appropriate profile status. These operations affect different records, so agree on the intended result before anyone uses a permanent removal control.']
    ], [['Google Business Profile Help — what removal from an account actually deletes', 'https://support.google.com/business/answer/4669092?hl=en'], report, roles]),
  guide('customer-wants-to-correct-google-review', 'A customer wants to correct a Google review. What can I send them?',
    'Send Google’s instructions for editing or deleting a contribution from the account that posted it. Let the reviewer choose the wording, rating and whether to make any change.',
    ['Contributor account', 'Edit or delete'], [
      ['Give directions without taking control', 'For example, a customer notices that they selected two stars while their written comments describe a completely different experience. They can open their own contributions in Maps, find the review and use its edit or delete control. A merchant account cannot change the customer’s star selection. The contributor must use the account that authored it.'],
      ['Keep service recovery independent', 'If you also owe that customer a refund or corrected invoice, deliver the remedy on the terms already agreed. Do not make it conditional on a new rating, revised wording or deletion. If an author independently updates their review, check whether the public text now resolves the original issue before pursuing a pending complaint.']
    ], [contributor, policy]),
  guide('report-misattributed-external-rating-google-profile', 'An outside rating on Google belongs to a different business. How do I report it?',
    'Follow the attribution link and determine whether the publisher has the wrong business or Google has connected the correct publisher page to the wrong profile. Those errors need different evidence.',
    ['Publisher listing', 'Google association'], [
      ['Check both ends of the link', 'Save the Google Business Profile URL and the exact external page it opens. Compare the names, addresses and official websites. A bakery may share a name with a restaurant in another province. If the external page correctly describes that restaurant, asking the publisher to delete its genuine reviews would leave the mistaken Google association unexplained.'],
      ['Send the issue to the right place', 'Google directs businesses to contact support when reviews from another website are attached to the wrong business. Include both URLs and the distinguishing details. If the external page itself attributes the review to the wrong establishment, contact that publisher about its source record. For a contribution authored directly on Google, the ordinary Google review reporting process applies.']
    ], [['Google Business Profile Help — third-party reviews and wrong associations', 'https://support.google.com/business/answer/10286840?hl=en'], report]),
  guide('report-google-maps-visitor-photo-update', 'How do I report a visitor update that looks like a Google review?',
    'A visitor photo update can have text and several pictures without being a star-rated review. Google offers separate controls for reporting the entire update or one of its photos.',
    ['Visitor update', 'Individual photo'], [
      ['Find the update in Maps', 'In the mobile Maps app, open the managed Business Profile, then Updates and By visitors. Find the post and use its More menu to report the update. This is useful when the caption is the problem or the whole post is unrelated. Looking only in Read reviews may leave you searching for a row that does not exist.'],
      ['Choose the smallest accurate target', 'Suppose the update includes two ordinary storefront photos and a third picture showing a private document. Google’s instructions allow an individual image to be reported from Photos. Capture enough context to identify that image without circulating the private document. Keep the update link or identifying details so a colleague can check exactly what remains visible later.']
    ], [['Google Business Profile Help — photo updates from customers', 'https://support.google.com/business/answer/9867764?hl=en'], ['Google Business Profile Help — report a customer photo', 'https://support.google.com/business/answer/6130451?hl=en']]),
  guide('google-review-removal-during-ownership-handover', 'How do we hand over an open Google review report when a manager leaves?',
    'Keep the public review link, branch, submission date, current status and any case reference with the business. Check profile access before the outgoing manager loses access to their work account.',
    ['Outgoing manager', 'Case continuity'], [
      ['Reconstruct the history once', 'A screenshot of one star is rarely enough for an incoming manager. Record which contribution was flagged, why, which account made the report and whether an appeal was submitted. Forward appropriate correspondence through approved business channels. Keep unrelated inbox contents and customer records out of the handover.'],
      ['Separate account changes from case decisions', 'Have the new manager confirm access to the intended Business Profile and inspect the tool from their own account. Do not assume a Google case or inbox transfers just because a staff name changed. If a decision cannot be located, use the existing reference and document the gap before making another submission. Profile access roles can be updated without sharing passwords.']
    ], [roles, report]),
  guide('report-one-passage-in-mixed-google-review', 'Can I report one passage in an otherwise genuine customer review?',
    'Yes, you can flag a review containing a specific possible violation and identify the passage that concerns you. The merchant reporting tool does not give the business an editor for someone else’s text.',
    ['Genuine complaint', 'Specific passage'], [
      ['Keep the legitimate part in view', 'Consider a customer who describes a late order accurately and then includes a cashier’s personal mobile number. Preserve the review in context and identify the private detail as the concern. Do not describe the entire customer interaction as fabricated just because one part of the review raises a policy issue.'],
      ['Choose what each action can achieve', 'A public reply can address the delayed order without repeating the number or identifying the staff member. Use the report for the potential policy violation. If the number later disappears but the criticism stays, check the current text before following up. A lower star rating does not show that the privacy issue remains unresolved.']
    ], [policy, report, manage]),
  guide('verify-google-review-date-before-reporting', 'The review date contradicts our records. Is that enough to report?',
    'Check which date you are comparing before treating it as evidence. Google says that when a customer updates a review, the displayed review date changes to reflect the latest update.',
    ['Visit date', 'Review update date'], [
      ['Rebuild the sequence', 'A shop closed on a Monday might see a review dated that Monday describing a Saturday appointment. The posting or update date does not establish the date of the visit. Look for a date explicitly mentioned in the text and any earlier authorized capture of the same contribution. Keep the source and time zone with each record.'],
      ['Use stronger contradictions when available', 'If the review says the author used a particular service before the location opened, check the opening date, any predecessor listing and whether the business served customers online then. Explain what the verified dates establish and which assumption remains. Where the discrepancy disappears once the timeline is corrected, a review report based on timing alone has little support.']
    ], [manage, policy]),
  guide('evaluate-paid-google-review-removal-proposal', 'What should I check before paying someone to report Google reviews?',
    'Ask what the provider will assess, what it will submit, how charges are triggered and who receives the decision. Google provides its own merchant reporting and eligible appeal routes.',
    ['Service scope', 'Evidence of outcome'], [
      ['Ask for one review-specific explanation', 'A useful assessment identifies the public contribution, the alleged policy issue and the material that supports it. A claim that every one-star review can be cleared says little about a genuine complaint over service quality. Distinguish payment for professional time from the ability to control a moderation decision. You can compare the proposed steps with Google’s own instructions.'],
      ['Agree how progress and results will be checked', 'Before ordering, settle what counts as success if a customer edits the text, the contribution disappears temporarily or the wrong branch was originally identified. Keep your own dated link and a record of who submits the appeal. A public example can usually be assessed before deciding whether anyone needs Business Profile access.']
    ], [report, policy, roles]),
  guide('google-review-threatening-staff-safety-report', 'A Google review threatens a staff member. What comes first?',
    'If someone is in immediate danger in Canada, contact emergency services immediately. Use Maps reporting for the published threat as a separate step when you can do so safely.',
    ['Immediate safety', 'Content report'], [
      ['Preserve the content without spreading it', 'Once it is safe, save the review link, exact language, branch and time it was visible. Keep private addresses, shift details and names out of public replies. If there is an existing incident reference, keep it in the business’s restricted record. A platform report cannot provide an emergency response.'],
      ['Report what was actually said', 'Identify the threat or incitement in the contribution so the reviewer can distinguish it from strong criticism. A statement that the author intends to make a consumer complaint is different from a threat to harm someone at the store. If another account posts the same threat, preserve that separate URL and the connection you can establish.']
    ], [['Royal Canadian Mounted Police — emergency and local contact information', 'https://rcmp.ca/en/contact-rcmp'], policy, report]),
  guide('google-review-contract-dispute-refund', 'Should I report a Google review about a disputed invoice?',
    'Start by comparing the public statement with the quote, accepted changes and invoice. A disagreement about price or value may call for a billing response even when the business considers the criticism unfair.',
    ['Contract dispute', 'Policy issue'], [
      ['Separate the arithmetic from the opinion', 'A reviewer may say a repair was too expensive while acknowledging the amount charged. That opinion differs from a statement that the shop billed twice. Verify the specific transaction privately. If the review also contains an advertisement or discloses personal information, identify that issue independently of the billing dispute.'],
      ['Resolve the account on its own terms', 'Offer an appropriate correction privately when a billing error occurred. Avoid putting invoice identifiers or customer payment details into a public reply, and keep any refund independent of deleting the review. If reporting is appropriate, explain the documented policy concern rather than asking Google to adjudicate the invoice.']
    ], [report, policy, manage]),
  guide('google-review-removal-relocation-old-address', 'Our business moved. Should we report reviews about the old address?',
    'First establish whether the reviews followed the same business through a move. Google generally transfers reviews when a business relocates under the same name, with exceptions for certain place-dependent categories.',
    ['Previous address', 'Same business?'], [
      ['Check the listing history', 'A customer might accurately describe parking at the previous premises. Find the date of the move and whether your original Business Profile was updated or a duplicate was accidentally created. Google advises businesses against creating a new profile merely because their physical location or ownership changed.'],
      ['Choose between profile support and a review report', 'If reviews are stranded on an accidentally duplicated profile, follow Google’s review-transfer guidance and gather both listing links. If the review is a genuine historical account of your own shop, a short reply can explain the new location. Report an individual review when there is a separate, specific content-policy concern.']
    ], [['Google Business Profile Help — move reviews across Business Profiles', 'https://support.google.com/business/answer/3098204?hl=en'], report]),
  guide('document-online-call-to-post-google-reviews', 'How can I document a public call to flood my Google listing?',
    'Preserve the public invitation, its timing and any review links that can be connected to it. A burst of ratings alone does not tell you which authors had genuine experiences.',
    ['Public invitation', 'Linked contributions'], [
      ['Capture the connection while it is visible', 'Save the public post URL, its publication time and the branch it named. If it instructs readers to repeat a distinctive phrase or explicitly says no visit is needed, compare that wording with the incoming contributions. Preserve the original sequence and time zones. Avoid sharing unrelated personal details from participants in a public business reply.'],
      ['Sort the reviews into evidence groups', 'Set aside reviews that describe plausible first-hand visits and those for which the only link is proximity in time. Identify the strongest matching examples individually for reporting. A call to post critical reviews is different from a demand for money in exchange for taking them down. Record any such demand in its own file and use the relevant reporting route.']
    ], [policy, report, ['Google Business Profile Help — review-related extortion', 'https://support.google.com/business/answer/16404809?hl=en']]),
  guide('assess-google-star-rating-without-text', 'How can I assess a one-star Google rating with no written review?',
    'A star-only rating contains no passage to check for language, threats or private details. Look for independent evidence of a genuine policy issue before deciding whether to flag it.',
    ['Star-only rating', 'External evidence'], [
      ['Look for evidence tied to the rating', 'A customer can choose a rating without explaining the visit. A blank comment and unfamiliar display name tell you little about who visited. Stronger evidence might be a vendor’s delivery list identifying the specific rating as purchased or an account publicly claiming it was posted as part of an organized campaign. Preserve the original source and the public rating link.'],
      ['Record uncertainty explicitly', 'A missing customer name, a low score and a fall in the business average do not establish three independent policy violations. If you cannot connect the rating to identifiable misconduct, record it as unconfirmed. If supporting evidence later appears, check that it matches the correct profile and contribution before reporting.']
    ], [contributor, policy, report]),
  guide('check-google-review-already-disappeared', 'A Google review vanished before I could report it. What should I do?',
    'Confirm what is publicly visible before filing a removal request. Keep the original evidence, but distinguish a review you cannot currently find from a confirmed Google enforcement decision.',
    ['Last seen', 'Public status'], [
      ['Check the link and the correct branch', 'Open the original review link and the business listing in a separate signed-out window if available. Try the individual contribution rather than relying on its position in the default review order. If the review is only visible in an email notification or an old screenshot, date that record and note how it was obtained.'],
      ['Be precise about the result', 'A contributor can edit or delete their own review, and reviews can also be delayed or removed through moderation. A broken share link does not establish which occurred. If there is nothing public left to report, retain a minimal case note. If it reappears, compare the actual wording and contributor before opening a new concern.']
    ], [contributor, ['Google Business Profile Help — missing or delayed reviews', 'https://support.google.com/business/answer/10313341?hl=en'], report]),
  guide('old-review-text-still-in-google-search-result', 'A removed review is still quoted in a Google result. How do I clear the old text?',
    'Open the exact page named by the search result. An unchanged copy on another website, an outdated organic search description and a live Maps contribution each have a different correction route.',
    ['Search result', 'Source page'], [
      ['Check whether the quotation is still on the source page', 'Imagine a directory copied a Google review before it disappeared from Maps. If the directory still publishes that wording, Google’s outdated-content tool cannot fix the publisher’s page. Contact the site that currently displays the quotation. Record the result URL and source-page URL so you can distinguish that copy from the original review.'],
      ['Use a refresh request only for a stale result', 'If the text is gone from the source but still appears in an ordinary Google Search result, consult Google’s Refresh Outdated Content guidance and its eligibility rules. The request concerns what Search shows about a changed page. If Maps still displays the original review and it appears to violate policy, report the contribution on the Business Profile instead.']
    ], [['Google Search Help — refresh outdated content', 'https://support.google.com/websearch/answer/6349986?hl=en'], report]),
  guide('review-removal-check-outcome-at-close', 'How do I verify what was removed before closing a review case?',
    'Check the specific contribution, its current wording and the recorded decision. A changed review count or rounded business score cannot establish that a particular report succeeded.',
    ['Specific contribution', 'Recorded result'], [
      ['Use the original identifier', 'Open the saved review link and verify the branch, author and visible text. If the review is still there but the private detail that prompted the report is gone, record an edit. If only the attached photo disappeared, record a media change. Both outcomes can matter to the business, but they describe different events from removal of the entire review.'],
      ['State what the evidence supports', 'Record the date checked and the decision source. “Google confirmed removal” requires a corresponding decision. “No longer visible when checked” is appropriate when all you have is an unavailable public contribution. Keeping these outcomes separate also makes future reports about case results more useful, particularly when service fees or internal performance measures depend on a verified event.']
    ], [report, manage, contributor])
];
