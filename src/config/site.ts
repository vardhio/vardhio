/**
 * Company details for the Vardhio site.
 * Values wrapped in [[like this]] are dummy copy: they render in bold, without brackets,
 * so they can be replaced later.
 */
export const site = {
  name: 'Vardhio',
  company: 'Mandasa Technologies Pvt Ltd',
  url: (import.meta.env.VITE_SITE_URL || 'https://vardhio.com').replace(/\/$/, ''),
  supportEmail: 'master@vardhio.com',
  legalEmail: 'master@vardhio.com',
  phone: '+91 62614 62404',
  phoneTel: '+916261462404',
  website: 'https://vardhio.com',
  address: 'Arihant Tower, RamTekri, Mandsaur, MP, India 458001',
  registration: 'CIN U72900MP2023PTC064405',
  grievanceOfficer: '[[Ankit Rawal, Director]]',
  governingLaw: '[[Laws of India, with courts at Mandsaur, Madhya Pradesh]]',
  effectiveDate: '28 December 2026',
  deletionAck: '[[3 business days]]',
  deletionDone: '[[30 days]]',
  social: [
    { label: 'Facebook', href: '' },
    { label: 'Instagram', href: '' },
    { label: 'LinkedIn', href: '' },
  ],
  legalApproved: true,
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
  deletionEndpoint: import.meta.env.VITE_DELETION_ENDPOINT || '',
}

export const isPlaceholder = (value: string) => !value || value.startsWith('[[')
