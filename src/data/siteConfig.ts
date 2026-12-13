/**
 * Central site configuration.
 *
 * IMPORTANT: every value in `contact` below is PLACEHOLDER data.
 * Replace phone, email, address, hours and social links with verified
 * Mercy Pneumatics details before publishing. Nothing here has been
 * verified against company records — do not add certification, capacity,
 * client or tenure claims without source data.
 */

export type NavItem = {
  label: string;
  to: string;
};

export type ContactChannel = {
  id: string;
  label: string;
  value: string;
  href: string;
};

/** PLACEHOLDER — main line followed by two secondary mobile numbers. */
const contactPhones = [
  { id: 'main', label: 'Main', value: '+91 9867413791', href: 'tel:+919867413791' },
  { id: 'secondary-1', label: 'Secondary', value: '+91 9967043238', href: 'tel:+919967043238' },
  { id: 'secondary-2', label: 'Secondary', value: '+91 9967648371', href: 'tel:+919967648371' },
] satisfies ContactChannel[];

/** PLACEHOLDER — main address followed by two secondary email addresses. */
const contactEmails = [
  { id: 'main', label: 'Main', value: 'advaitfatnaik@gmail.com', href: 'mailto:advaitfatnaik@gmail.com' },
  {
    id: 'secondary-1',
    label: 'Secondary',
    value: 'touchsampada@gmail.com',
    href: 'mailto:touchsampada@gmail.com',
  },
  {
    id: 'secondary-2',
    label: 'Secondary',
    value: 'apatiyan@yahoo.com',
    href: 'mailto:apatiyan@yahoo.com',
  },
] satisfies ContactChannel[];

export const siteConfig = {
  name: 'Mercy Pneumatics',
  nameUpper: 'MERCY PNEUMATICS',
  tagline: 'Industrial Automation & Fluid Power',
  subTagline: 'PRECISION PNEUMATIC ENGINEERING',
  description:
    'Pneumatic cylinders, valves and hydro-pneumatic equipment for industrial automation — with application engineering support.',
  url: 'https://www.mercypneumatics.com',

  // PLACEHOLDER — replace with verified contact details before launch.
  contact: {
    phones: contactPhones,
    emails: contactEmails,
    // Primary entries, used by the header, footer and other single-line spots.
    phone: contactPhones[0].value,
    phoneHref: contactPhones[0].href,
    email: contactEmails[0].value,
    emailHref: contactEmails[0].href,
    address: 'Nalasopara (W),Mumbai, Maharashtra, India',
    hours: 'Mon – Sat: 09:00 – 18:00 IST',
    whatsapp: '',
  },

  socialLinks: {
    linkedin: '',
    x: '',
    facebook: '',
    youtube: '',
  },

  nav: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Products', to: '/products' },
    { label: 'Contact', to: '/contact' },
  ] satisfies NavItem[],

  copyrightYear: new Date().getFullYear(),
};

export type SiteConfig = typeof siteConfig;
