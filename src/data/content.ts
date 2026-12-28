export const nav = [
  { label: 'Home', href: '/#home' },
  { label: 'Features', href: '/#features' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'About Us', href: '/#about' },
  { label: 'FAQs', href: '/#faqs' },
  { label: 'Contact Us', href: '/#contact' },
]

export const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms and Conditions', href: '/terms-and-conditions' },
  { label: 'Data Deletion', href: '/data-deletion' },
  { label: 'Cookie Policy', href: '/cookie-policy' },
  { label: 'Acceptable Use Policy', href: '/acceptable-use-policy' },
  { label: 'Refund and Cancellation', href: '/refund-and-cancellation' },
]

export const faqs: { q: string; a: string }[] = [
  { q: 'What is Vardhio?', a: 'Vardhio is an AI-powered local business growth platform. It brings Google Business Profile management, Facebook and Instagram management, WhatsApp Business automation and AI content creation into one place. It is developed and operated by Mandasa Technologies Pvt Ltd.' },
  { q: 'Do I need to download an app?', a: 'No. Vardhio is a mobile web app: you open it in your phone’s browser. There is nothing to install from an app store.' },
  { q: 'Who can use Vardhio?', a: 'Local and small to medium-sized businesses, including retail stores, restaurants and cafes, salons, clinics and service businesses, as well as agencies that manage accounts for several businesses.' },
  { q: 'Which platforms can I connect?', a: 'Google Business Profile, Facebook Pages, Instagram Professional accounts and WhatsApp Business Accounts. Each connection needs your permission.' },
  { q: 'Can I manage multiple business locations?', a: 'Yes. You can set up your business profile and locations in Vardhio. Professional is built for businesses that look after more than one location. Starter is for a single business.' },
  { q: 'How does Google Business Profile management work?', a: 'You connect a profile you own or are authorised to manage. You can then run a profile audit, manage reviews with AI reply drafts, create Google Posts, manage photos and view performance and local visibility insights. Vardhio cannot guarantee any position in Google Search or Maps.' },
  { q: 'Can Vardhio generate social media posts and images?', a: 'Yes. You can generate captions, posts, images and promotional creatives for social media and WhatsApp, including bulk WhatsApp creatives. Review AI-generated content before you publish it.' },
  { q: 'Can I schedule Facebook and Instagram posts?', a: 'Yes. You can plan posts in a content calendar and use scheduled and automatic publishing. You can also set comment auto-replies and Instagram DM automation.' },
  { q: 'How does WhatsApp automation work?', a: 'You connect WhatsApp Business and handle chats in a shared inbox. You can set automated replies and FAQs, message templates and follow-up automation, and track delivery and message status. Customers must have agreed to hear from you, and WhatsApp template and reply rules still apply.' },
  { q: 'What are AI credits?', a: 'AI credits measure your use of AI features such as generating captions, images and replies. Starter includes 200 AI credits each month and Professional includes 500. You can see usage history and recharge when you need more.' },
  { q: 'Can I manage multiple team members?', a: 'Yes. You can add team members and roles. Professional includes team access so people can share a WhatsApp inbox. Starter is for one team member.' },
  { q: 'Do I need a professional Instagram account?', a: 'Yes. Instagram publishing and message tools work with Professional accounts (Business or Creator). Some setups also need the account to be linked to a Facebook Page.' },
  { q: 'How can I contact Vardhio?', a: 'Email {master@vardhio.com|mailto:master@vardhio.com}, call {+91 62614 62404|tel:+916261462404}, or use the {contact form|/#contact} on this page.' },
]

export const plans = [
  {
    name: 'Starter',
    tagline: 'Show up on social, every week.',
    price: '999',
    credits: '200',
    featured: false,
    features: [
      { label: 'Business profile and location setup', included: true },
      { label: 'Facebook and Instagram posting and scheduling', included: true },
      { label: 'AI captions, posts and image generation', included: true },
      { label: 'Content calendar and automatic publishing', included: true },
      { label: 'WhatsApp and social promotional creatives', included: true },
      { label: '1 team member', included: true },
      { label: 'Google Business Profile tools', included: false },
      { label: 'WhatsApp shared inbox and automation', included: false },
      { label: 'AI review, comment and message replies', included: false },
      { label: 'Multiple locations and team roles', included: false },
    ],
  },
  {
    name: 'Professional',
    tagline: 'Create more. Reply faster. Grow online.',
    price: '1,999',
    credits: '500',
    featured: true,
    badge: 'More for your business',
    features: [
      { label: 'Business profile and location setup', included: true },
      { label: 'Facebook and Instagram posting and scheduling', included: true },
      { label: 'AI captions, posts and image generation', included: true },
      { label: 'Content calendar and automatic publishing', included: true },
      { label: 'Google Business Profile management', included: true },
      { label: 'WhatsApp shared inbox and automation', included: true },
      { label: 'AI review, comment and Instagram DM replies', included: true },
      { label: 'Bulk WhatsApp creative generation', included: true },
      { label: 'Multiple locations, team members and roles', included: true },
    ],
  },
]
