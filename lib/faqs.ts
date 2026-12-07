// Single source for the FAQ: the visible list (components/FAQ.tsx) and the
// FAQPage JSON-LD on the homepage (faqJsonLd below) are both built from this
// array, so they can never get out of step.
//
// Every answer describes what the app actually does today
// (F:\safeguarding\dcgu-consent). No legal claims without a cited source.

export type Faq = { q: string; a: string }

export const faqs: Faq[] = [
  {
    q: 'Is there a setup fee?',
    a: 'No. There are no setup fees, no onboarding fees, and no hidden costs of any kind. Your subscription covers everything.',
  },
  {
    q: 'How many staff users can we have?',
    a: 'Unlimited. Add as many coaches, administrators, and county staff as you need. Your subscription covers your entire organisation.',
  },
  {
    q: 'Where is our data stored?',
    a: 'Your data is stored in the EU (Ireland). A small number of service providers, such as our email and payment providers, are based in the US. Any transfer is covered by UK-approved safeguards such as the International Data Transfer Agreement or Standard Contractual Clauses. Your data handling is built to support UK GDPR compliance.',
  },
  {
    q: 'Do you store DBS certificates?',
    a: 'No. We never upload or store DBS certificates, and CountyConsent refuses any file you try to add. Only a record of the check is kept: the check type, certificate number, date issued, decision, DBS Update Service status and renewal date. The certificate number is hidden on screen apart from its last four digits.',
  },
  {
    q: 'Who can see volunteer check records?',
    a: 'Only your club or county admins. Team managers and other staff users cannot see them. SentinelHQ staff can access them for support and maintenance only.',
  },
  {
    q: 'Can we cancel anytime?',
    a: 'Yes. You can cancel at any time and your subscription will run until the end of the current monthly billing period.',
  },
  {
    q: 'Is it really built for golf organisations?',
    a: 'Yes. CountyConsent was built in direct partnership with Durham County Golf Union and is designed for both county unions and individual golf clubs. It reflects how clubs and counties really work, and helps them keep clear, complete safeguarding and consent records they can show when asked.',
  },
  {
    q: 'Can I see the platform before signing up?',
    a: 'Yes. You can try the interactive demo on our website, or request a guided walkthrough with our team. We\'ll show you the full platform and answer any questions before you commit to anything.',
  },
  {
    q: 'What does a parent actually have to do?',
    a: 'They open the link in their email and fill in one online form on their phone, tablet or computer. It covers their contact details, emergency contacts, GP, any medical needs and the consents, and they sign by typing their name. Once they submit, the junior\'s record updates straight away.',
  },
  {
    q: 'Do parents need to download an app or set up an account?',
    a: 'No. There is nothing to download and no account or password to remember. Each parent gets a secure link that is unique to their child and opens in any web browser.',
  },
  {
    q: 'How do we get our juniors onto the system?',
    a: 'You can upload a spreadsheet (CSV) with each junior\'s name, date of birth and parent email, or add juniors one at a time. County unions can also bring in a Golf Genius event roster. Emails that arrive by spreadsheet or Golf Genius are held until someone at your club or county confirms they belong to a parent or guardian, and nothing is sent until they do.',
  },
  {
    q: 'Does it work with Golf Genius?',
    a: 'Yes. You can link a trip to a Golf Genius event and bring in its roster using your own Golf Genius API key. It brings in each player\'s name, date of birth, email and home club, and matches juniors you already have so they are not added twice. It only reads from Golf Genius: CountyConsent never sends golfer data back to it.',
  },
  {
    q: 'What if a parent doesn\'t fill in the form?',
    a: 'Your dashboard shows every junior who still needs consent, and each trip shows how many forms are in. You can resend a request to one parent with a click, or send to everyone still outstanding at once. Bulk sends skip anyone emailed in the last 24 hours, so no parent gets a flurry of emails.',
  },
  {
    q: 'Who can see a junior\'s medical details?',
    a: 'Only people at your own club or county who have admin access. Staff users with read-only access cannot see medical details, and no other club or county can see your juniors at all.',
  },
  {
    q: 'Can our team managers see medical notes and emergency contacts on the day of an event?',
    a: "Yes. Your admins can print a confidential Medical Summary and a Trip List for each trip, showing medical needs and each junior's main emergency contact, to hand to the team manager on the day. Team managers don't need a login of their own.",
  },
  {
    q: 'How do you look after children\'s data?',
    a: 'Your club or county stays in control of its juniors\' data, and we handle it on your behalf under a Data Processing Agreement. It is stored in the EU (Ireland) and protected by encryption in transit, access controls and row-level security. Key actions, such as sending requests, signing forms and exporting records, go into an audit log that cannot be changed or deleted. SentinelHQ Limited is registered with the ICO (ZC175485).',
  },
  {
    q: 'What happens when a junior turns 18?',
    a: 'On their 18th birthday, CountyConsent flags the record and adds it to a list for review. Nothing is deleted or changed automatically. Your club or county decides what happens to the record, in line with its own policy.',
  },
  {
    q: 'Can a single club use it, or is it just for counties?',
    a: 'A single club can use it. The Golf Club plan is for one club managing its own junior members, and the County Union plan adds tools for searching players across affiliated clubs and running county trips.',
  },
  {
    q: 'How much does it cost for a club?',
    a: 'The Golf Club plan is £99 a month. There is no setup fee and no charge per user, so you can add as many staff as you need. You can cancel at any time.',
  },
  {
    q: 'Can we get our records out if we leave?',
    a: 'Yes. Your data stays yours. If you leave, we export your records and send them to you, then delete or return them as you choose, as set out in our Terms and Data Processing Agreement. While you are with us, admins can print a full report on any junior and download the audit log as a spreadsheet.',
  },
  {
    q: 'Who is behind CountyConsent?',
    a: 'CountyConsent is made by SentinelHQ Limited, a UK company registered in England and Wales. It was built by Kevin Jager.',
  },
]

// schema.org FAQPage, from the same array as the visible FAQ.
export function faqJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }
}
