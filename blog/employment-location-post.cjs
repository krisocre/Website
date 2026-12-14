const mapsPolicy = 'https://support.google.com/contributionpolicy/answer/7400114?hl=en';
const reportingGuide = 'https://support.google.com/business/answer/4596773?hl=en';

module.exports = [
  {
    slug: 'google-review-from-former-employee',
    title: 'Can You Remove a Google Review From a Former Employee?',
    heading: 'A former employee left a Google review. What can you report?',
    description: 'Google lists former employment as a possible conflict of interest. See what a Canadian employer can document, what to keep private and how to report the review.',
    deck: 'A post about working the closing shift and a complaint about buying a coffee tell you different things. Here’s how to document a possible employment conflict without publishing someone’s work history.',
    type: 'Google review policy / Employment',
    minutes: 3,
    leadCover: {
      file: 'google-review-from-former-employee-lead.webp',
      alt: 'Illustrated Google star review with two possible contexts for the writer’s experience, former employee and customer.',
      caption: 'The connection between the writer and the experience they describe is the useful part of a conflict-of-interest report.'
    },
    serviceLabel: 'Assess a possible employment conflict',
    serviceSummary: 'For a free assessment, send the public Google review link and one sentence about the work connection you can substantiate. Keep personnel records with your business.',
    relatedSlugs: ['contractor-family-conflicts', 'review-report-evidence-checklist', 'report-one-passage-in-mixed-google-review'],
    toc: [
      ['relationship', 'What Google’s policy covers'],
      ['three-posts', 'Three posts from the same café'],
      ['case-note', 'A short, private case note'],
      ['follow-up', 'Reporting and follow-up']
    ],
    body: `
      <p class="lede">Yes, you can report a Google review based on a former employee’s relationship with your business. Start with the detail that connects the post to the job. A one-star rating the morning after someone leaves may prompt you to look, but the timing alone tells you very little about who wrote it.</p>

      <h2 id="relationship">When does past employment matter?</h2>
      <p>Google identifies current or former employment as a possible conflict of interest in reviews. That gives an employer a specific question to investigate. Does the wording or another reliable fact connect this contribution to that relationship? Look for the same evidence whether the post praises management or criticizes it. <a href="${mapsPolicy}">Google Maps policy on rating manipulation and conflicts of interest</a>.</p>

      <h2 id="three-posts">Three reviews a café manager might receive</h2>
      <p>Imagine a Halifax café gets one of the following posts. Each deserves a different response.</p>
      <ul>
        <li><strong>“I used to close this café on Fridays. The manager changed my shifts every week.”</strong> The writer describes working at the café in their own words. Save that passage and the link. A case note can identify the work-related subject without debating the scheduling complaint.</li>
        <li><strong>“My takeaway coffee was cold.”</strong> The manager recognises the display name as a former colleague’s. There are two separate questions here. Can the manager reliably identify the writer, and what do they know about the visit? A former staff member can also buy a coffee. Record a known employment connection and a known purchase accurately, including facts that complicate the case.</li>
        <li><strong>One star, no text, an unfamiliar account.</strong> A recent departure is the only apparent link. There is no stated workplace experience to quote. Keep the observation dated and leave the author’s identity open.</li>
      </ul>

      <h2 id="case-note">What would you put in the report?</h2>
      <blockquote><p>“The writer says they used to close this location on Fridays. The complaint concerns how the manager assigned shifts. We are asking for an assessment under the conflict-of-interest policy.”</p></blockquote>
      <p>That fictional note relies entirely on the public post. If a manager also has firsthand knowledge, write down what that person can confirm. A dismissal letter can expose an address, pay information and other employees’ names. Keep it out of the initial assessment. If Google requests supporting material through a suitable channel, choose the smallest relevant extract and redact unrelated details.</p>
      <p>A public reply has a different audience. Future customers can read it long after the dispute ends. If you reply, keep the discussion of individual employment matters private. When the post itself discloses someone’s sensitive details, use the <a href="google-review-shares-private-information.html">guide to private information in Google reviews</a>.</p>

      <h2 id="follow-up">File the report and keep the decision</h2>
      <p>Open the review on the affected Business Profile and use its reporting control. Select the available reason that best matches the facts. Keep the review link, the date and any status Google provides. If Google finds no violation, check whether its tool offers a one-time appeal. Prepare the particular work-related passage or corroborating fact you want reconsidered. <a href="${reportingGuide}">Google’s reporting and appeal instructions</a>.</p>
      <p>You can use that route yourself for free. If you want someone to review a mixed customer-and-employee case before you use an appeal, <a href="/">ReviewRemoval can assess the public post</a> and explain the work it could undertake. <a href="../google-review-removal-process.html#existing-report">See what an assessment covers after a report</a>.</p>
    `
  },
  {
    slug: 'google-review-wrong-business-location',
    title: 'Google Review on the Wrong Business or Branch? What to Do',
    heading: 'What to do when a Google review lands on the wrong business or branch',
    description: 'A review names another branch, address or service. Compare the two locations, see a worked report and choose how to handle a misplaced Google review in Canada.',
    deck: 'The complaint may be genuine even when it lands on the wrong pin. Compare the location on the review with the place the customer actually describes before you ask for removal.',
    type: 'Business Profile / Location errors',
    minutes: 3,
    leadCover: {
      file: 'google-review-wrong-business-location-lead.webp',
      alt: 'Illustration of a star review beside two map pins, comparing the listing that received a review with the location described.',
      caption: 'Use the public listing and the customer’s own location detail to check where a review belongs.'
    },
    serviceLabel: 'Assess a misplaced Google review',
    serviceSummary: 'Send the review link, the affected branch and the location detail that seems inconsistent. We can assess the mismatch before you decide whether to approve paid work.',
    relatedSlugs: ['google-review-qr-code-opens-wrong-branch', 'google-reviews-after-buying-a-business', 'practitioner-or-clinic-which-google-profile-to-review'],
    toc: [
      ['compare', 'Compare the two locations'],
      ['worked-example', 'An Ottawa branch mix-up'],
      ['response', 'Reply or report the review'],
      ['profile-change', 'When several reviews move']
    ],
    body: `
      <p class="lede">If a Google review describes a different business, make a note of the sentence that gives it away. An exact address, a venue name or a service offered at only one branch is more useful than the fact that nobody remembers the customer. Google’s Maps policy connects reviews to experiences at the place being reviewed. <a href="${mapsPolicy}">Google’s Maps content policy, including off-topic content</a>.</p>

      <h2 id="compare">Put the two locations side by side</h2>
      <ol>
        <li><strong>Open the listing that actually received the review.</strong> Save the individual review link and the listed street address. A screenshot of a brand name by itself can look identical at every branch.</li>
        <li><strong>Find the place the wording points to.</strong> Compare the named street, neighbourhood, facility or service with each branch’s public page. If a service recently moved, check which location offered it at the time of the visit.</li>
        <li><strong>Check whether both branches took part.</strong> One might accept an order and the other fulfil it. A customer might phone one location about a purchase at another. A reference to a second city alone rarely resolves which team the complaint concerns.</li>
      </ol>

      <h2 id="worked-example">An Ottawa garden-centre mix-up</h2>
      <p>Suppose the same retailer runs a small Westboro flower shop and an Orléans garden centre. A two-star review on the Westboro profile says, “We waited at the soil-loading bay in Orléans.” The owner opens both public branch pages. The Orléans page lists bulk soil pickup. The Westboro shop sells bouquets. Here is a case note the manager could prepare for this fictional example.</p>
      <blockquote><p>“This review appears on our Westboro flower-shop listing. The writer identifies the Orléans loading bay. Our location pages show the addresses and list bulk soil pickup at Orléans. Please assess the review against the place where it appears.”</p></blockquote>
      <p>Keep those two public links beside the review URL. If the post had said only “I waited too long,” the branch manager would have no geographical clue to check. Even with a clear street name, first check whether the Westboro team booked or handled part of the order.</p>

      <h2 id="response">What to say to the reviewer, and when to report</h2>
      <p>A brief reply can help when the location is ambiguous. For example, “This is our Westboro flower shop. Was your visit to the Orléans garden centre? We’d like to get the feedback to the right team.” The reviewer controls their own contribution and can edit or delete it. Give them room to clarify where the problem happened. <a href="https://support.google.com/maps/answer/6230175?hl=en">Google’s instructions for people who want to change their own review</a>.</p>
      <p>If the public facts support a location mismatch, open the affected listing, report the review and choose the available reason that fits. Save the status with that branch’s URL. For several locations, the <a href="../google-review-case-tracker.html">Google review case tracker</a> lets the next manager find the original report. If there is already a decision, check the available appeal route before filing again. <a href="${reportingGuide}">Google’s review reporting and status instructions</a>.</p>

      <h2 id="profile-change">Did several old reviews appear together?</h2>
      <p>A collection of old reviews appearing <a href="google-review-removal-relocation-old-address.html">after a relocation or profile change</a> calls for a different check. Find the old and current profiles and record when the business moved. Google has separate guidance on when reviews can follow a business to a new profile. Look there before treating each historical review as an individual wrong-branch complaint. <a href="https://support.google.com/business/answer/3098204?hl=en">Google’s guidance on moving reviews across Business Profiles</a>.</p>
    `
  }
];
