import { site } from '../config/site'

export type Block = string | string[]
export type PolicyDoc = {
  path: string
  title: string
  seoTitle: string
  description: string
  intro: string
  sections: { heading: string; blocks: Block[] }[]
}

const { company: C, legalEmail, supportEmail, address, effectiveDate, phone, website } = site
const contact = {
  heading: 'Contact us',
  blocks: [
    `Vardhio is developed and operated by ${C}.`,
    [`Email: {${legalEmail}|mailto:${legalEmail}}`, `Support: {${supportEmail}|mailto:${supportEmail}}`, `Phone: {${phone}|tel:${site.phoneTel}}`, `Website: {vardhio.com|${website}}`, `Address: ${address}`, `Company registration: ${site.registration}`, `Privacy / grievance officer: ${site.grievanceOfficer}`, 'Website form: {Contact Us|/#contact}'],
  ],
}

const privacy: PolicyDoc = {
  path: '/privacy-policy',
  title: 'Privacy Policy',
  seoTitle: 'Privacy Policy | Vardhio by Mandasa Technologies Pvt Ltd',
  description: 'How Mandasa Technologies Pvt Ltd collects, uses, shares, stores and deletes data for Vardhio, including Google, Facebook, Instagram and WhatsApp data.',
  intro: `This policy explains how ${C} ("we") handles information when you visit ${website.replace('https://', '')} or use the Vardhio service. ${C} owns and operates Vardhio and is responsible for this information.`,
  sections: [
    { heading: 'Who this policy covers', blocks: [
      'It covers website visitors, business customers, their team members, and people whose messages, comments or reviews reach a business through an account it has connected to Vardhio.',
      'When we process a business’s customer conversations, we do so on behalf of that business. The business decides why it contacts its customers and is responsible for having a lawful basis and any required consent.',
    ] },
    { heading: 'Information we collect', blocks: [
      'On this website we receive only what you type into the contact or data deletion forms: your name, business name, email, phone number and message or request. Our hosting provider may also record standard server logs such as IP address and browser type.',
      'When you use the Vardhio service we may collect:',
      [
        'Registration details: name, email, phone number and sign-in information',
        'Business profile and location details: business name, category, addresses, opening hours and contact information',
        'User and team details: names, emails, roles and permissions of people you invite',
        'Google Business Profile data: profile and location information, reviews and replies, posts, photos and performance data',
        'Facebook and Instagram data: account and Page identifiers, names, profile images, posts, media, comments, direct messages and insights, limited to the permissions you grant',
        'WhatsApp Business data: WhatsApp Business Account and phone number identifiers, message templates, contacts who message you, message content and delivery status',
        'Access tokens issued by Google and Meta so that Vardhio can act for you. We do not receive your Google, Facebook or Instagram password',
        'Images, videos, files and text you upload, and content generated with AI features',
        'Subscription, plan, credit and billing records. Payment card details are handled by the payment provider [[Razorpay]]',
        'Usage information such as features used, actions taken, device and browser details and error logs',
      ],
    ] },
    { heading: 'Why we process it', blocks: [[
      'To create and secure your account and manage team access',
      'To connect the accounts you choose and show and manage their data inside Vardhio',
      'To publish, schedule, reply and send messages when you instruct us or set up an automation',
      'To generate captions, images, replies and suggestions you request',
      'To manage subscriptions, credits, invoices and payments',
      'To provide support, prevent fraud and abuse, and keep the service working',
      'To meet legal obligations',
    ], 'We rely on your consent, the performance of our contract with you, our legitimate interest in running a secure service, or a legal obligation, depending on the activity. You can withdraw consent at any time.'] },
    { heading: 'AI service providers', blocks: [
      'When you use an AI feature, the content needed for that task (for example your prompt, a product photo, or the review you want to reply to) is sent to third-party AI service providers to produce the result.',
      'We do not use Google, Facebook, Instagram or WhatsApp data to train generalised AI models. [[AI providers process request data only to return the result and retain it for up to 30 days]]',
      'AI output can be wrong or unsuitable. You are responsible for reviewing it, including anything you set to publish or send automatically.',
    ] },
    { heading: 'Google user data', blocks: [
      'Vardhio’s use and transfer of information received from Google APIs will adhere to the {Google API Services User Data Policy|https://developers.google.com/terms/api-services-user-data-policy}, including the Limited Use requirements.',
      'We use this data only to provide the Google Business Profile features you can see in Vardhio. We do not sell it or use it for advertising. People at our company do not read it unless you give permission, it is needed for security or to investigate abuse, or the law requires it.',
    ] },
    { heading: 'Meta platform data', blocks: [
      'We use data from Facebook, Instagram and WhatsApp only to provide the features you have enabled, in line with the Meta Platform Terms, Meta Developer Policies and WhatsApp Business terms. We do not sell it or use it to build advertising profiles.',
    ] },
    { heading: 'Sharing information', blocks: [
      'We do not sell personal information. We share it only with:',
      ['Service providers for hosting, storage, AI processing, email, payments, analytics and support, who act on our instructions', 'Google and Meta, when we perform an action you ask for on their platforms', 'Your team members, according to their role', 'Authorities or advisers, where required by law or to protect rights and safety', 'A successor business in a merger or sale, subject to this policy'],
      'Current service providers and data locations: [[Amazon Web Services and Google Cloud, with hosting in India and other regions]]',
    ] },
    { heading: 'Storage and retention', blocks: [
      'We keep information while your account is active and as long as needed for the purposes above. After account deletion or a verified deletion request, data is removed within the timeline on our {Data Deletion page|/data-deletion}, except records we must keep by law.',
      'Retention periods for backups, logs and billing records: [[backups 30 days, logs 90 days, billing records 8 years]]. Data received from Google or Meta is also subject to the limits those platforms set.',
    ] },
    { heading: 'Security', blocks: [
      'We use reasonable technical and organisational measures intended to protect information, such as access controls and encrypted connections (HTTPS). No system is completely secure, and we cannot guarantee security. We will notify affected users and authorities of a data breach where the law requires.',
    ] },
    { heading: 'Third-party integrations and disconnection', blocks: [
      'Google, Facebook, Instagram and WhatsApp apply their own privacy policies to their services. You can disconnect an account inside Vardhio, or remove Vardhio’s access from your Google Account or Meta business settings. Disconnecting stops new data being collected. See {Data Deletion|/data-deletion} to have stored data removed.',
    ] },
    { heading: 'Your rights and data deletion', blocks: [
      'Depending on where you live, including under India’s Digital Personal Data Protection Act, 2023, you may have the right to access, correct, delete or obtain a copy of your personal information, withdraw consent, object to certain processing, nominate a person to act for you, and complain to us or to a data protection authority.',
      'To make a request, use the {data deletion form|/data-deletion} or email us. If you are a customer of a business that uses Vardhio, you can contact that business, or contact us and we will help direct your request.',
    ] },
    { heading: 'Children', blocks: ['Vardhio is a business service and is not intended for anyone under 18.'] },
    { heading: 'International transfers', blocks: ['Information may be processed in countries other than yours. Where required, we use appropriate safeguards for these transfers.'] },
    { heading: 'Changes to this policy', blocks: ['We will post updates on this page and change the effective date. We will give additional notice of significant changes.'] },
    contact,
  ],
}

const terms: PolicyDoc = {
  path: '/terms-and-conditions',
  title: 'Terms and Conditions',
  seoTitle: 'Terms and Conditions | Vardhio',
  description: 'The terms for using Vardhio, operated by Mandasa Technologies Pvt Ltd: accounts, integrations, subscriptions, AI credits, acceptable use and liability.',
  intro: `These terms are an agreement between you and ${C}, the operator of Vardhio. By using Vardhio you accept them.`,
  sections: [
    { heading: 'Accounts and eligibility', blocks: ['You must be at least 18, able to enter a contract, and authorised to act for the business you register. Give accurate information, keep your sign-in details confidential and tell us promptly about unauthorised use.'] },
    { heading: 'Business account responsibilities and team access', blocks: ['You may connect only accounts you own or are authorised to manage. You are responsible for your team members, the roles you give them and everything done through your account. Remove access when someone leaves. Agencies must have their clients’ permission, and clients keep control of their own profiles.'] },
    { heading: 'Third-party integrations', blocks: ['Features that use Google, Facebook, Instagram or WhatsApp depend on those platforms, their APIs, approvals and policies. You must follow their terms. A platform may change, limit or withdraw functionality, and we are not responsible for its decisions, including account restrictions or how content is ranked or distributed.'] },
    { heading: 'Subscription plans, billing and renewals', blocks: ['Plans are billed monthly in Indian rupees (INR) and renew automatically until cancelled. Current plan prices and features are shown on the Vardhio website before you buy. We will give [[7 days]] notice of price changes. Cancellation and refunds are covered by our {Refund and Cancellation policy|/refund-and-cancellation}.'] },
    { heading: 'AI credits, recharge, expiry and usage limits', blocks: ['AI features use credits. The number used depends on the task. Credits have no cash value and cannot be transferred.', ['Starter includes 200 AI credits each month', 'Professional includes 500 AI credits each month', 'Recharge credits: [[100 credits for ₹499, 250 credits for ₹999]]', 'Expiry of included credits: [[unused included credits expire at the end of the billing month]]', 'Rollover: [[unused included credits do not roll over]]', 'Expiry of recharged credits: [[recharged credits do not expire]]'], 'Plans also limit locations, accounts, team members, automations and other usage. We may throttle activity that threatens the service or breaches platform limits.'] },
    { heading: 'Acceptable use', blocks: ['You must follow our {Acceptable Use Policy|/acceptable-use-policy}, which forms part of these terms.'] },
    { heading: 'Your content', blocks: ['You keep your rights in content you upload. You give us a limited licence to host, process, transmit and publish it as needed to provide the service. You confirm you have the rights and consents needed.', 'As between you and us, you may use AI-generated output created for you, to the extent the law allows. Similar output may be generated for others, and you are responsible for checking accuracy, rights and legality before use.'] },
    { heading: 'Service availability', blocks: ['We aim to keep Vardhio available but do not promise uninterrupted or error-free service. We may change or discontinue features. Early access features may be limited. We do not guarantee sales, leads, search rankings or any business result.'] },
    { heading: 'Suspension and termination', blocks: ['You may stop using Vardhio at any time. We may suspend or end access for breach, non-payment, legal or platform requirements, or risk to others. Where practical we will tell you why. After termination, data is handled as described in our {Privacy Policy|/privacy-policy}.'] },
    { heading: 'Intellectual property', blocks: [`Vardhio, its software, design and brand belong to ${C} or its licensors. You receive a limited, non-exclusive, non-transferable right to use the service. Do not copy, resell or reverse engineer it except as the law permits.`] },
    { heading: 'Disclaimers and limitation of liability', blocks: ['The service is provided "as is" to the extent the law allows. We are not liable for indirect or consequential loss, lost profits or lost data. Our total liability is limited to [[the fees you paid in the previous 3 months]]. Nothing limits liability that cannot lawfully be limited.'] },
    { heading: 'Changes to these terms', blocks: ['We may update these terms. We will post the new version here and give notice of significant changes. Continued use means you accept them.'] },
    { heading: 'Governing law', blocks: [`These terms are governed by the ${site.governingLaw}.`] },
    contact,
  ],
}

const deletion: PolicyDoc = {
  path: '/data-deletion',
  title: 'Data Deletion Instructions',
  seoTitle: 'User Data Deletion Instructions | Vardhio',
  description: 'How to delete your Vardhio account and data received from Facebook, Instagram, WhatsApp and Google, and how to disconnect connected accounts.',
  intro: `You can ask ${C} to delete your Vardhio account and the data we received through connected platforms. You do not need to sign in to make a request.`,
  sections: [
    { heading: 'How to request deletion', blocks: ['Use any of these options:', [`Submit the {request form|#request} on this page`, `Email {${legalEmail}|mailto:${legalEmail}} from your registered email address with the subject "Data deletion request"`, `Call {${phone}|tel:${site.phoneTel}} and ask for a data deletion request`], 'Tell us your name, registered email, business name, the platform or account concerned, and whether you want your whole account or only certain data deleted.'] },
    { heading: 'Delete data from Facebook and Instagram', blocks: ['Ask for deletion using the form above and choose Facebook or Instagram. To stop further access right away, also remove Vardhio in your Facebook settings under Business integrations (or Apps and websites), or in Meta Business settings.'] },
    { heading: 'Delete data from WhatsApp Business', blocks: ['Ask for deletion using the form and choose WhatsApp. Business owners can also remove Vardhio’s access to their WhatsApp Business Account in Meta Business settings. If you are a person who messaged a business that uses Vardhio, include that business’s name and your WhatsApp number so we can locate the conversation.'] },
    { heading: 'Delete Google Business Profile data', blocks: ['Ask for deletion using the form and choose Google. You can also remove Vardhio from your Google Account under third-party connections. When you tell us you have stopped using Vardhio to manage a Business Profile, we will unlink it within 7 business days and give up any management access.'] },
    { heading: 'Disconnecting accounts', blocks: ['You can disconnect any connected account inside Vardhio, or through the platform settings described above. Disconnecting stops future access but does not by itself delete everything already stored, so send a deletion request if you want that too.'] },
    { heading: 'What happens to access tokens', blocks: ['When an account is disconnected or deleted, we stop using its access token, revoke it with the platform where the platform supports this, and delete it from our active systems.'] },
    { heading: 'How we verify requests', blocks: ['We may ask you to reply from the registered email address or confirm control of the business account. This prevents someone else from deleting your data. We use verification details only for this purpose.'] },
    { heading: 'Processing and timelines', blocks: [[`We acknowledge your request within ${site.deletionAck}`, 'We verify your identity and authority', `We delete the data from active systems within ${site.deletionDone}`, 'Backup copies expire on their normal cycle: [[30 days]]', 'We confirm by email when the request is complete'], 'Deleting data from Vardhio does not delete posts, reviews or messages already held by Google or Meta. Remove those on the platform itself.'] },
    { heading: 'Information we may keep', blocks: ['We may keep limited records where the law requires it or to resolve disputes and prevent fraud, such as invoices, tax records and a log that the deletion request was handled. These are used only for that purpose and deleted when no longer required.'] },
    contact,
  ],
}

const cookies: PolicyDoc = {
  path: '/cookie-policy',
  title: 'Cookie Policy',
  seoTitle: 'Cookie Policy | Vardhio',
  description: 'What cookies and similar technologies the Vardhio website uses today and how you can manage them in your browser.',
  intro: 'This policy describes the cookies and similar technologies used on the public Vardhio website.',
  sections: [
    { heading: 'What cookies are', blocks: ['Cookies are small text files a website stores in your browser. Similar technologies include local storage and pixels.'] },
    { heading: 'What this website uses', blocks: [[
      'Essential cookies: none are set by this website today',
      'Functional cookies: none',
      'Analytics cookies: none. No analytics tool is installed',
      'Marketing cookies: none. No advertising pixels or trackers are installed',
    ], 'Fonts and images are served from this website itself. Our hosting provider may keep standard server logs, which are not cookies.'] },
    { heading: 'Cookie preferences', blocks: ['Because no optional cookies are used, there is nothing to accept or reject and no cookie banner is shown. If we add analytics or marketing tools, we will update this page first and ask for consent where required.'] },
    { heading: 'Managing cookies', blocks: ['You can view, block or delete cookies in your browser’s privacy settings. Blocking cookies has no effect on reading this website.'] },
    contact,
  ],
}

const acceptable: PolicyDoc = {
  path: '/acceptable-use-policy',
  title: 'Acceptable Use Policy',
  seoTitle: 'Acceptable Use Policy | Vardhio',
  description: 'Rules for using Vardhio: no spam or unauthorised bulk messaging, responsible AI use, platform policy compliance and enforcement.',
  intro: 'This policy sets out what you may not do with Vardhio. It applies to every user and team member.',
  sections: [
    { heading: 'Spam and bulk messaging', blocks: [['Sending unsolicited or repetitive messages, comments or posts', 'Bulk messaging people who have not agreed to hear from your business', 'Using bought, scraped or borrowed contact lists', 'Continuing to message someone who has opted out']] },
    { heading: 'WhatsApp messaging', blocks: ['Follow the WhatsApp Business Messaging Policy. Get opt-in before messaging, use approved templates where required, respect reply windows, give people a clear way to reach a human and to stop messages, and do not send restricted or prohibited goods or content.'] },
    { heading: 'Unauthorised access', blocks: [['Connecting accounts you do not own or manage with permission', 'Trying to access other customers’ accounts or data', 'Probing, scraping, overloading or bypassing limits or security of the service']] },
    { heading: 'AI generation', blocks: [['Creating deceptive, defamatory, hateful, sexual or violent content', 'Impersonating a real person or business, or using others’ brands without permission', 'Creating fake reviews, fake testimonials or misleading offers', 'Presenting AI output as professional medical, legal or financial advice']] },
    { heading: 'Illegal or harmful content', blocks: ['Do not use Vardhio for anything unlawful, fraudulent or harmful, including content that exploits children, incites violence, infringes intellectual property or spreads malware.'] },
    { heading: 'Platform policy compliance', blocks: ['You must follow Google Business Profile policies, the Meta Platform Terms, Facebook and Instagram Community Standards and WhatsApp policies. Do not offer incentives for reviews or ask only happy customers to review.'] },
    { heading: 'Violations and suspension', blocks: ['We may remove content, limit features, suspend or close an account, and report unlawful activity. Serious violations can lead to immediate suspension without refund, subject to applicable law. To report misuse or appeal a decision, contact us.'] },
    contact,
  ],
}

const refund: PolicyDoc = {
  path: '/refund-and-cancellation',
  title: 'Refund and Cancellation Policy',
  seoTitle: 'Refund and Cancellation Policy | Vardhio',
  description: 'How cancellation, renewals, billing cycles, AI credit recharges, refunds, failed payments and disputes work for Vardhio subscriptions.',
  intro: `This policy applies to paid Vardhio subscriptions and credit recharges sold by ${C}. Plans are billed monthly in Indian rupees. Bold items are dummy values and can be updated later.`,
  sections: [
    { heading: 'Subscription cancellation', blocks: [`You can cancel by emailing {${supportEmail}|mailto:${supportEmail}} or calling {${phone}|tel:${site.phoneTel}}. Cancellation takes effect [[at the end of the current billing period]].`] },
    { heading: 'Renewals and billing cycles', blocks: ['Subscriptions are billed monthly in advance in Indian rupees (INR) and renew automatically unless cancelled at least [[7 days]] before the renewal date.'] },
    { heading: 'Credit recharge and unused credits', blocks: ['Recharged credits are added after successful payment. Unused included credits: [[expire at the end of the billing period and are not refunded]]. Unused recharged credits on cancellation: [[remain available until used and are not refunded]].'] },
    { heading: 'Refund eligibility', blocks: ['Subscription fees: [[generally non-refundable once the plan is activated, except for duplicate charges, failure to activate the plan, charges after cancellation, or where the law requires a refund]]. Credit recharges: [[generally non-refundable once credits are added; credits already used cannot be refunded]]. Duplicate or incorrect charges will be reviewed and corrected. Approved refunds go to the original payment method within [[7 to 10 business days]]. Rights you have under consumer law are not affected.'] },
    { heading: 'Failed payments', blocks: ['If a payment fails we may retry it and notify you. Access to paid features may be limited after [[3 days]] until payment succeeds.'] },
    { heading: 'Payment disputes', blocks: [`Please contact {${supportEmail}|mailto:${supportEmail}} or {${phone}|tel:${site.phoneTel}} within [[7 days]] of a charge so we can resolve it. This does not remove your right to dispute a charge with your bank.`] },
    contact,
  ],
}

export const policies: PolicyDoc[] = [privacy, terms, deletion, cookies, acceptable, refund]
export const policyMeta = { effectiveDate }
