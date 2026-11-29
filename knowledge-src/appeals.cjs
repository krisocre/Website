const decisions = ['Google Business Profile Help — report inappropriate reviews and appeal a decision', 'https://support.google.com/business/answer/4596773?hl=en'];
const rules = ['Google Maps — prohibited and restricted content', 'https://support.google.com/contributionpolicy/answer/7400114?hl=en'];
const mapStatus = ['Google Maps — track reports and understand report statuses', 'https://support.google.com/contributionpolicy/answer/7445749?hl=en-CA'];
const ownerAppeals = ['Google Business Profile Help — appeals by restriction and region', 'https://support.google.com/business/answer/13597551?hl=en'];

function guide(slug, title, answer, visual, sections, sources) {
  return { slug, title, answer, visual, sections, sources };
}

module.exports = [
  guide('write-a-one-time-google-review-appeal', 'What should a one-time Google review appeal actually say?',
    'Lead with the passage or behaviour you want assessed, explain the specific rule it raises, then give the fact that connects the two. Google offers a one-time appeal for eligible review decisions.',
    ['Review passage', 'Policy and evidence'], [
      ['Build an argument someone else can check', 'Suppose a reviewer says both that the service was slow and that they work for a named rival. The queue is a matter of experience. For a conflict-of-interest appeal, identify the statement about employment and any reliable public material that corroborates it. A reader should understand the possible conflict without having to decide whether the queue was actually long.'],
      ['Use the space for facts that bear on the decision', 'Include the correct branch and review date, a short quotation and the relevant policy wording in your own words. If the original report missed a material detail, explain what it was. A demand for removal, a list of unrelated policies or a prediction of lost sales leaves the reviewer guessing which part of the post needs assessment.']
    ], [decisions, rules]),
  guide('appeal-multiple-google-reviews', 'Can I appeal several Google reviews at once?',
    'The Reviews Management Tool lets a business select up to ten eligible reviews in an appeal submission. Give each selected review its own reason, even if the reviews arrived together.',
    ['Up to 10 reviews', 'One reason per review'], [
      ['Keep the connections visible', 'Make a short working list with the public link, branch, review date and policy concern for each item. If four reviews contain the same unusual referral offer, show that repeated passage. If a fifth review merely describes rude service, it needs separate grounds. A shared posting date alone tells the assessor little about what happened.'],
      ['Check the selection before submitting', 'Match each selected item against your working list, especially if display names are similar or several locations use the same trading name. Keep a copy of that selection. Later, if only some posts disappear, check each public review and the email decision rather than treating the whole group as one outcome.']
    ], [decisions, rules]),
  guide('google-review-missing-from-appeal-selection', 'Why is a reported review missing from my appeal list?',
    'First check the Google Account, Business Profile and stage of the original report. Google’s merchant tool shows eligible decisions for the selected business.',
    ['Correct account', 'Eligible decision'], [
      ['Start from the exact listing', 'Open the saved review link and compare the business name and address with the branch selected in the Reviews Management Tool. A manager for two nearby locations can select the wrong one even when both have the same sign and logo. Confirm the account shown by the tool has access to the intended profile.'],
      ['Identify the missing step', 'If the report is still pending, there is no initial refusal to appeal yet. If the review has already been escalated, check that case and the associated email account. If none of the displayed states explains what you see, save the review URL and a dated screenshot of the tool before seeking help. Avoid claiming a specific rejection on the basis of an empty list.']
    ], [decisions]),
  guide('escalated-google-review-no-decision-email', 'My review says “escalated”. Where is the appeal decision?',
    'Google sends an email about the result of a merchant review appeal. An escalated entry in the tool can persist after a decision to keep the review, so check the correspondence as well as the status.',
    ['Escalated status', 'Decision email'], [
      ['Trace the appeal back to its account', 'Check the inbox and spam folder of the account used for the appeal. If an agency or another manager submitted it, ask them for the outcome and original review link. Two messages about different reviews on the same profile can look almost identical when forwarded without their original subject or date.'],
      ['Record what you can establish', 'A visible review and an escalated label do not establish when an appeal was decided. Record the last tool status and date, whether the public review opens, and the wording of any result email. If you need assistance locating correspondence, supply that record and case reference where available. Keep “no decision located” distinct from a confirmed denial.']
    ], [decisions]),
  guide('options-after-final-google-review-appeal', 'What options remain after a Google review appeal is denied?',
    'For the same review decision, Google describes one merchant appeal. The practical next step depends on the result and whether a separate, documented incident has since occurred.',
    ['Final decision', 'New incident?'], [
      ['Close the original file cleanly', 'Save the final message, public review URL and the policy issue Google was asked to consider. If the remaining dispute concerns wait times, service quality or a bill, consider a short public response that offers a private way to resolve it. Asking colleagues to repeat the same flag provides no new account of the experience.'],
      ['Recognize a genuinely different matter', 'Suppose a week later someone sends an explicit demand for payment to take the reviews down. Keep the original messages, review links and connection between them. Google has a dedicated route for review-related extortion. A newly discovered demand can justify using that route. An ordinary disagreement with the first decision does not establish an extortion claim.']
    ], [decisions, ['Google Business Profile Help — report review-related extortion', 'https://support.google.com/business/answer/16404809?hl=en']]),
  guide('appeal-google-maps-own-review-vs-business', 'Who can appeal when Google removes a customer’s own review?',
    'A contributor challenging a restriction on their own Google Maps content uses the contributor process where an appeal is available. A business appealing the refusal to remove a review uses the merchant process.',
    ['Reviewer’s account', 'Merchant’s account'], [
      ['Match the decision to the person affected', 'If a customer says their genuine five-star review was removed, ask them to check the contribution status in their own Maps profile. The business cannot see the contributor’s private notices by looking at its public listing. The contributor can consult their notice and the available appeal controls without sharing their Google password with the business.'],
      ['Avoid a filing that asks for the opposite outcome', 'A merchant report asks Google to take down a public review. It does not request restoration. Conversely, when a shop wants a published review removed for a possible policy violation, an appeal about the shop owner’s own Maps contributions would address a different decision. Keep the original notification and identify whose content it describes before choosing a route.']
    ], [decisions, ['Google Maps — appeal content and profile restrictions', 'https://support.google.com/contributionpolicy/answer/12648169?hl=en']]),
  guide('google-maps-report-cancelled-or-restored', 'What do “cancelled” and “restored” mean on a Maps report?',
    'Google Maps uses separate statuses for a cancelled report and for content that was removed and later restored. Read the wording in the reporting account before deciding whether any action remains.',
    ['Cancelled report', 'Restored content'], [
      ['Look at the current version of the contribution', 'A report can be cancelled when the reported contribution or place was changed or removed. Open the saved link and compare the current listing and wording with your dated capture. If the original phone number has been edited out, for example, the privacy issue you reported may already be resolved even though the star rating remains.'],
      ['Keep the two histories separate', 'Restored describes the status of content returned after removal. Save the status and capture the currently public contribution. Check whether the particular report offers an appeal. Do not infer why the content returned from the label alone or equate this Maps report screen with the merchant Reviews Management Tool.']
    ], [mapStatus, decisions]),
  guide('canada-profile-suspension-or-review-appeal', 'My Canadian Business Profile is suspended. Which appeal do I need?',
    'Google provides a Business Profile appeals process for suspended or disabled profiles. If the entire listing is restricted, start with that decision before investigating individual review visibility.',
    ['Profile suspension', 'Account evidence'], [
      ['Read precisely what was restricted', 'Locate the message that identifies the profile and check the public address or service area against the details in the account. If you run a mobile business, do not create a second storefront listing simply to make the reviews visible again. Google advises against creating a new profile for the same business while an appeal is under review.'],
      ['Use evidence about the business itself', 'Prepare relevant documentation, such as official business registration or a qualifying utility bill, where the details match the profile being appealed. A screenshot of a customer’s star rating cannot establish that the business is eligible at the stated location. Once the profile decision arrives, check which reviews are actually visible before treating any individual contribution as missing.']
    ], [ownerAppeals, ['Google Business Profile Help — fix a suspended or disabled profile', 'https://support.google.com/business/answer/4569145?hl=en']]),
  guide('canada-rejected-business-edit-photo-support', 'Google rejected my business edit or photo in Canada. Where do I go?',
    'For a Canadian Business Profile, Google directs businesses to contact support for rejected business edits or media. A refusal to publish your own edit is a different decision from a refusal to remove a customer review.',
    ['Business edit', 'Customer contribution'], [
      ['Describe the object that was rejected', 'If the issue is a new storefront photograph, identify the profile and the image you uploaded. If it is a business-name edit, record the currently shown name and the exact change you requested. A support message that only says “Google removed my content” does not distinguish these decisions from a review filter or suspended profile.'],
      ['Supply evidence for that one change', 'For an address correction, use material that ties the business to the correct location. For rejected media, retain the original image and any notice explaining the problem. If a visitor posted the photo you object to, follow the customer-photo reporting route instead. Google’s appeals guidance lists different processes by region, so use the instructions for a business located in Canada.']
    ], [ownerAppeals, ['Google Business Profile Help — request removal of customer photos', 'https://support.google.com/business/answer/6130451?hl=en']]),
  guide('appeal-google-business-review-posting-restriction', 'How do I challenge a restriction on my business receiving reviews?',
    'Google can restrict a Business Profile for fake engagement. Check the business notification for the restriction being applied and use the appeal route for that merchant decision.',
    ['Posting restriction', 'Merchant notification'], [
      ['Identify the business-level action', 'Possible measures include a temporary restriction on new reviews, temporary unpublishing of existing ratings or reviews, or a public warning. Record which measure Google communicated and the affected profile. A single customer whose post is delayed is insufficient to establish a business-wide restriction.'],
      ['Review the collection practices at issue', 'Retrieve the actual review invitation customers received, including messages sent by vendors or individual branches. A receipt that offers a discount for a public review raises a materially different issue from a receipt with an unconditional review link. Preserve dates, any corrections you made and the explanation for the appeal. Avoid disputing a merchant-level action with a list of unrelated individual one-star reviews.']
    ], [['Google Business Profile Help — restrictions for fake engagement', 'https://support.google.com/business/answer/14114287?hl=en'], rules]),
  guide('google-reviews-missing-after-profile-reinstatement-support', 'How do I ask about reviews missing after profile reinstatement?',
    'Google directs businesses with reviews missing after reinstatement to contact support. Build the request around the reinstated profile and the visibility change you can actually document.',
    ['Reinstated profile', 'Missing reviews'], [
      ['Connect the before and after to one listing', 'Keep the reinstatement message, the public Maps link and any previous dated evidence from the same profile. Include a known review link if you have one. If the website has an old review-count screenshot, check that it belongs to the same branch and record its capture date. A screenshot copied across a franchise website can point to a different profile entirely.'],
      ['Separate observations from assumptions', 'A drop from a known historical count identifies a discrepancy. It cannot identify the missing contributors or establish that every lost review was policy-compliant. Tell support what changed, when you first observed it and whether the public listing can currently receive reviews. Keep the support reply with the reinstatement record so another manager can follow the same case.']
    ], [['Google Business Profile Help — missing and delayed reviews', 'https://support.google.com/business/answer/10313341?hl=en'], ownerAppeals]),
  guide('translate-evidence-bilingual-google-review-appeal', 'How should I explain a French or bilingual review in an appeal?',
    'Keep the original wording alongside a brief translation if translation helps explain the policy issue. Preserve the part that gives the words their meaning, especially when slang, sarcasm or a quoted third party is involved.',
    ['Original passage', 'Contextual translation'], [
      ['Show who said what', 'A Quebec customer might quote an insult they say they heard from staff. That differs from the author directing the same phrase at a person. Identify the speaker and add a short English gloss if needed for your submission. Label it as your translation and keep the original screenshot connected to the public review link.'],
      ['Limit the inference to what the text supports', 'An ambiguous expression may sound more threatening or more certain in a literal translation. Explain the surrounding sentence and identify the specific behaviour Google is being asked to assess. If your team disagrees about the interpretation, retain that uncertainty. Google’s policy is the basis of the report, and a translation is supporting context rather than proof of misconduct.']
    ], [rules, decisions]),
  guide('google-review-edited-during-appeal', 'What if a reviewer changes the wording during my appeal?',
    'Treat the original and current text as two versions of one contribution until you establish otherwise. Recheck whether the passage you appealed is still public before taking any further action.',
    ['Reported wording', 'Current wording'], [
      ['Compare the exact change', 'Suppose the original post included an employee’s private phone number. If the contributor later removes the number but keeps the one-star rating, record the change. The original privacy concern may be resolved even if the business still disputes the rating. Google notes that customers can update reviews and that the displayed date may change after an update.'],
      ['Keep the appeal attached to the right version', 'Save dated captures and any case reference. If a decision arrives referring to earlier content, check what remains visible and whether there is a current policy issue. A shorter edit or a changed date does not, on its own, promise a new appeal right. In correspondence, identify precisely which version each example refers to.']
    ], [decisions, ['Google Business Profile Help — replies and review updates', 'https://support.google.com/business/answer/3474050?hl=en']])
];
