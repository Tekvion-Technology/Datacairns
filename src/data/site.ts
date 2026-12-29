export const contact = {
  email: 'info@datacairns.com',
  sales: 'sales@datacairns.com',
  partnerships: 'partnerships@datacairns.com',
  phone: '+971 55 330 8802',
  phoneHref: 'tel:+971553308802',
  addressLines: ['7th Floor, Sapphire Tower', 'Dubai, United Arab Emirates'],
};

export interface NavLink {
  label: string;
  href: string;
  /** Opens a dropdown listing every published use case. */
  useCases?: boolean;
}

/** `entity` is the operator named on the legal pages: use the registered company name. */
export const legal = {
  entity: 'Datacairns',
  updated: '29 December 2026',
};

export const legalLinks: NavLink[] = [
  { label: 'Privacy Notice', href: '/privacy-notice/' },
  { label: 'Terms of Use', href: '/terms-of-use/' },
  { label: 'Cookie Policy', href: '/cookie-policy/' },
];

/** Links set to '#' have no address yet and stay hidden until they get one. */
export const hasAddress = (href: string) => href !== '#';

/** Where the "Log in" button goes: the Datacairns app. */
export const signInUrl = 'https://datacairns.tekvion-me.com/Account/Login?returnUrl=https%3A%2F%2Fdatacairns.tekvion-me.com%2F';
/** TODO: the address of the Datacairns LinkedIn page. */
export const linkedInUrl = '#';

export const mainNav: NavLink[] = [
  { label: 'Product', href: '/#platform' },
  { label: 'Use cases', href: '/use-cases/', useCases: true },
  { label: 'Why Datacairns', href: '/#how-it-works' },
  { label: 'Resources', href: '/#ecosystem' },
];

/** `useCases` puts every published use case above the column's own links. */
export const footerColumns: { h: string; useCases?: boolean; links: NavLink[] }[] = [
  {
    h: 'Product',
    links: [
      { label: 'Platform', href: '/#platform' },
      { label: 'AI Assistant', href: '/#assistant' },
      { label: 'Agents', href: '/#agents' },
      { label: 'Governance', href: '/#how-it-works' },
    ],
  },
  {
    h: 'Use cases',
    useCases: true,
    links: [{ label: 'All use cases', href: '/use-cases/' }],
  },
  {
    h: 'Resources',
    links: [
      { label: 'Docs', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Events', href: '#' },
    ],
  },
  {
    h: 'Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Trust center', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Contact', href: '/contact/' },
    ],
  },
];
