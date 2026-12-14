// Canadian business scenarios are illustrative. The linked policies govern the reporting routes.
const policy = ['Google Maps contribution policies', 'https://support.google.com/contributionpolicy/answer/7400114?hl=en'];
const report = ['Report a Business Profile review', 'https://support.google.com/business/answer/4596773?hl=en'];
const privacy = ['Google Maps rules on personal information', 'https://support.google.com/contributionpolicy/answer/7400114?hl=en'];

module.exports = [
  {
    slug: 'dental-practice-review-patient-details',
    title: 'A Google review names a dentist or another patient. Which detail matters?',
    answer: 'Google allows the name of a public-facing professional who practises under that name. A different patient’s identity paired with a treatment detail raises a separate privacy question.',
    visual: ['Practitioner named', 'Patient identifiable'],
    sections: [
      ['Read the sentence from the waiting room', 'Imagine a reviewer describes their own late appointment and names the dentist on the clinic sign. Both details describe the visit. The next sentence identifies another person in the waiting room and names the treatment they received. A report can point to that sentence and the kind of detail exposed without repeating the patient’s name or condition.'],
      ['Choose a reply that reveals no record', 'An owner can acknowledge the wait or explain how the practice receives feedback privately. Leave appointment confirmations, chart notes and billing records out of the public thread. Save the review link, the location of the disclosure and a redacted copy for [an initial assessment](/#quote). If the concern is only that the reviewer disliked the dentist’s chairside manner, the team has a service complaint to consider.']
    ], sources: [privacy, report]
  },
  {
    slug: 'veterinary-review-who-attended',
    title: 'Can a veterinary clinic challenge a review from someone absent from the invoice?',
    answer: 'An animal’s visit can involve a family member, a foster carer and the person who paid. A billing-name mismatch leaves the reviewer’s firsthand experience unresolved.',
    visual: ['Account holder', 'Person at the visit'],
    sections: [
      ['Reconstruct the contact without naming the family', 'Suppose a reviewer says they sat with the dog while someone else paid for emergency care. The clinic’s invoice lists a different surname. Ask the team which public-facing parts of the encounter the post describes, such as after-hours intake or [a telephone estimate](auto-repair-estimate-google-review.html). Those can be real experiences even when the writer did not sign a consent form.'],
      ['Look for a checkable mismatch', 'If a post names a 24-hour surgical service the practice has never operated, check whether staff might have referred the owner elsewhere. A case note can cite dated public service descriptions and distinguish a referral from care delivered on site. Keep treatment records and identifying details private. For a complaint about a quoted wait or a difficult conversation, address the process without publicly reconstructing the animal’s treatment.']
    ], sources: [policy, report]
  },
  {
    slug: 'hotel-review-source-before-reporting',
    title: 'Where should a Canadian hotel report a review displayed on Google?',
    answer: 'Check who published the review before starting a case. A hotel panel may display reviews supplied by a travel provider as well as reviews written on Google.',
    visual: ['Written on Google', 'External source label'],
    sections: [
      ['Follow the attribution on the individual entry', 'A guest-relations manager sees a complaint about a room facing the car park. Before promising the general manager a Google appeal, open the entry and record its source label and destination. For [third-party content on a Canadian profile](report-misattributed-external-rating-google-profile.html), Google directs owners to the source website. Keep that provider’s confirmation separate from any report made about a Google-authored post.'],
      ['Handle a complaint that appears in both places', 'Two copies of similar wording can belong to different systems. Save both URLs and identify the objection for each. A low score for noise is ordinary guest feedback. A public post exposing a different guest’s personal contact details raises a particular privacy concern. Track the outcome on each source separately and check which entry still appears before declaring the matter resolved. When requesting [help with the Google review](/), identify which entry was actually published on Maps.']
    ], sources: [['Google explains third-party reviews', 'https://support.google.com/business/answer/10286840?hl=en'], report]
  },
  {
    slug: 'restaurant-delivery-platform-google-review',
    title: 'A restaurant review describes a delivery problem. Who provided the experience?',
    answer: 'A delivery order can involve the restaurant, the courier and the ordering service. Separate what the reviewer experienced from the business functions each party actually controlled.',
    visual: ['Food preparation', 'Courier handoff'],
    sections: [
      ['Read the complaint against the order journey', 'A customer writes that the meal was cold and the driver rang the wrong flat. The meal came from the restaurant and the temperature could reflect several stages. The restaurant’s use of an independent courier does not establish that the entire review belongs somewhere else. A useful public reply can acknowledge the delivery concern and explain how a customer can reach the appropriate support route.'],
      ['A different restaurant makes a different case', 'Suppose the reviewer names another restaurant and describes the signature dish listed on that venue’s menu. Verify that it was never a shared kitchen, pop-up or recently changed menu item. Preserve the two public menus and the exact wording. Those are useful starting points for a [professional Google review assessment](/#quote). That comparison offers more useful evidence for [a location or experience mismatch](google-review-wrong-business-location.html) than a list of transactions under customers’ real names.']
    ], sources: [policy, report]
  },
  {
    slug: 'auto-repair-estimate-google-review',
    title: 'Can an auto shop report a Google review about an estimate that never became a repair?',
    answer: 'A customer can have a genuine experience obtaining a quote or dropping in for advice. A completed repair invoice is only one possible record of contact.',
    visual: ['Estimate requested', 'Repair authorized'],
    sections: [
      ['Separate the counter visit from the work order', 'A driver says they were quoted a diagnostic fee and left before booking. Finding no completed job fits that account. If the review criticises how the estimate was explained, the owner can describe the shop’s general estimate process or invite private contact. There is no need to publish a plate number, VIN or customer name to address it.'],
      ['When the work described is independently checkable', 'A post instead says the shop rebuilt a transmission at its downtown bay. The shop handles glass only. Check its services at the time and whether it arranged work through a partner. If public service information supports a mismatch, cite the specific repair and the shop’s scope in a report. Keep the dispute about whether a quote was expensive separate from the question of [which shop did the work](google-review-wrong-business-location.html).']
    ], sources: [policy, ['Google explains service business reviews', 'https://support.google.com/business/answer/9950987?hl=en'], report]
  },
  {
    slug: 'moving-company-subcontractor-review',
    title: 'Does a subcontracted move qualify as a Google review of the company that booked it?',
    answer: 'Look at the business the customer booked, who communicated with them and who arranged the crew. A subcontractor’s truck at the door does not settle which company the customer experienced.',
    visual: ['Booking company', 'Crew on site'],
    sections: [
      ['Trace one job through two businesses', 'A family books with an Edmonton moving company. A partner crew arrives late and the booking company handles the complaint. A review of the company that took the booking can describe a real service relationship. The manager can explain who coordinates changes and claims without posting the family’s old or new address.'],
      ['Document a genuinely unrelated move', 'If the review identifies another mover’s phone line and branded booking portal, compare the publicly advertised details with your own and check for shared dispatch, referrals or former trading names. Preserve [public links and the words that identify the other provider](google-review-wrong-business-location.html). Use those facts in a policy report if they support a mismatch. If a move crosses provincial lines, the [Canadian assessment](../review-removal-canada.html) can start with the profile of the branch that handled the booking. Claims about breakage or prices in a move you actually arranged call for their own private resolution.']
    ], sources: [policy, report]
  },
  {
    slug: 'car-dealer-manufacturer-google-review',
    title: 'Can a dealership remove a review about the vehicle manufacturer?',
    answer: 'Separate comments about the product from the interaction at the dealership. A complaint about how a dealer handled a recall or warranty enquiry can describe that location’s service.',
    visual: ['Vehicle design', 'Dealer interaction'],
    sections: [
      ['Find the dealer’s part in the account', 'A reviewer dislikes a vehicle’s range and says a service adviser dismissed the complaint. The first point concerns the product and the second concerns the dealer. Reporting the whole review as unrelated because it mentions a manufacturer overlooks the encounter at the service desk. A reply can explain the appointment or escalation process without disclosing the customer’s warranty history.'],
      ['Prepare a report about an unrelated campaign', 'A series of posts instead repeats a national advertising slogan and [calls for a boycott without describing a visit](document-online-call-to-post-google-reviews.html) or contact. Record the precise passages and any public material that explains their origin. Timing alone does not identify the writers. Report the contributions whose wording supports an off-topic concern and keep accounts of genuine test drives or service visits separate.']
    ], sources: [policy, report]
  },
  {
    slug: 'property-manager-building-google-review',
    title: 'Is a tenant’s review about the building or its property manager?',
    answer: 'The lease and payment account may belong to the landlord while maintenance requests go to the manager. Check which entity supplied the experience described in the review.',
    visual: ['Building owner', 'Management office'],
    sections: [
      ['Draw the management timeline', 'A tenant describes months of unanswered lift complaints. Find the period in question, the building named and who managed the property then. If your company handled those requests, the lack of a direct financial transaction with the tenant says little about their experience. A public reply can give the maintenance escalation route without identifying the tenant or their unit.'],
      ['Distinguish an old complaint from a wrong listing', 'If your office managed [a similarly named building across town](google-review-wrong-business-location.html), the review’s street name and public management notices may support a mismatch. A management change at the same building is a separate fact. Identify which Business Profile received the review and the dates the responsibility changed. For [help assessing reviews across Canadian locations](../review-removal-canada.html#regions), include the affected property and manager in the case note. Keep leases, arrears information and access records out of a public response or initial assessment.']
    ], sources: [policy, report]
  },
  {
    slug: 'staffing-agency-google-review-job-advertisement',
    title: 'A Google review advertises a job under our staffing agency’s name. What can we report?',
    answer: 'Check whether the post describes working with a recruiter or uses the agency’s review section to solicit applicants. The author’s invitation, destination and claimed affiliation are evidence you can document.',
    visual: ['Recruiter experience', 'Job solicitation'],
    sections: [
      ['Read the invitation from an applicant’s perspective', 'An applicant who describes a cancelled interview is recounting contact with the agency, even if they never secured a placement. A supposed review telling applicants to send identity documents to an unfamiliar recruiter makes a different claim. Record the public post, its destination as displayed and the wording that suggests an affiliation. Avoid forwarding applicants’ documents or interacting with a suspicious destination.'],
      ['Compare the claimed vacancy with public recruitment material', 'Use the agency’s published application channels and dated vacancy information to explain discrepancies. The absence of an advertised job by itself proves little, since legitimate vacancies expire. A specific public solicitation combined with [impersonation evidence](reviewer-impersonation.html) gives a reviewer a concrete policy issue to examine. If the account description itself misuses the agency’s identity, record its link separately from the review. For [Google review removal assistance](/), identify the specific review separately from the recruiter’s wider activity.']
    ], sources: [policy, report, ['Google Maps guidance on contributor profiles', 'https://support.google.com/contributionpolicy/answer/9968060?hl=en']]
  },
  {
    slug: 'funeral-home-attendee-google-review',
    title: 'Can an attendee review a funeral home if another relative made the arrangements?',
    answer: 'An attendee may have direct experience of the venue, staff or accessibility even if one relative signed the contract. Assess the individual account before treating several family reviews as duplicates.',
    visual: ['Arranging relative', 'Attendee experience'],
    sections: [
      ['Identify what each person could observe', 'One relative handled scheduling while another waited outside a locked accessible entrance. Both can have relevant firsthand observations from the same service. A single family invoice cannot establish that one person operated both Google accounts. Be careful about attributing identities or relationships from surnames on the posts.'],
      ['Protect private arrangements while preserving evidence', 'If a post shares [the personal mobile number of a living relative](google-review-shares-private-information.html), note where the number appears and whether it is publicly advertised for the business. A case note can identify the disclosure without repeating the digits. Where the complaint concerns accessibility or how staff spoke to attendees, address that concern privately or describe an actual venue improvement. Keep guest lists, contracts and family correspondence out of the public thread.']
    ], sources: [policy, report]
  },
  {
    slug: 'storage-facility-review-exposes-access-details',
    title: 'A storage-facility review shows private access details. What should the operator do?',
    answer: 'Handle exposed access information through the facility’s own security process first. Then identify precisely what the public contribution shows and whether the image or text contains a reportable policy issue.',
    visual: ['Site access', 'Public contribution'],
    sections: [
      ['Protect the facility without waiting for moderation', 'A customer posts about difficult after-hours entry and attaches a photograph of their access letter. If it reveals a credential that is still active, privately notify the responsible staff so they can address the exposure. Keep identifying documents out of a public reply. The customer’s criticism of the entry system can stand independently of the security issue in the attachment.'],
      ['Choose the report based on what is actually public', 'If the photograph also exposes a named renter’s private contact details, identify the disclosure and use [Google’s photo-reporting route](report-google-review-photo.html) for that image. A generic picture of a locked gate does not establish a privacy violation. Record the review and attachment separately so staff can see whether the sensitive image disappeared even if the star rating remains.']
    ], sources: [policy, ['Google’s customer photo reporting instructions', 'https://support.google.com/business/answer/6130451?hl=en']]
  }
];
