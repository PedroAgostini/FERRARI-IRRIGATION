export const business = {
  name: 'Ferrari Irrigation Inc.',
  url: 'https://ferrari.escolats.com.br',
  owner: 'Vinicios Ferrari Orlandelli',
  phoneDisplay: '(508) 280-5481',
  phoneE164: '+15082805481',
  email: 'vinicios@ferrariirrigation.com',
  instagram: 'https://www.instagram.com/ferrari_irrigation/',
  /* Paste the Facebook page link here. Every Facebook link on the site stays hidden while this is empty. */
  facebook: '',
  towns: ['Barnstable', 'Brewster', 'Chatham', 'Dennis', 'Eastham', 'Falmouth', 'Harwich', 'Hyannis', 'Mashpee', 'Orleans', 'Yarmouth'],
  hours: 'Monday to Saturday, 7am to 6pm',
};

/* Add `href` when a service page exists. The panel button then turns into "Learn more". */
export const services: { name: string; text: string; href?: string }[] = [
  { name: 'Sprinkler System Installation', text: "Custom underground sprinklers built for Cape Cod's sandy soil. Even coverage, no hoses to drag." },
  { name: 'Irrigation System Repair', text: 'Soggy spots and high water bills point to an underground leak. Vinicios traces it and seals it.' },
  { name: 'Spring Irrigation Start-Up', text: 'Get ahead of the spring rush. Full activation, pressure checks and winter-damage fixes in one visit.' },
  { name: 'Irrigation Winterization', text: 'Shut your system down the right way. Protect valves, fittings and pipes from the freeze.' },
  { name: 'Irrigation System Inspection', text: 'Water coming out does not mean it works right. We look for seepage, drift and wasted coverage.' },
  { name: 'Landscaping Lights', text: 'Light driveways, patios and trees with low-maintenance fixtures wired for Cape Cod weather.' },
];

/* Real reviews only, copied word for word from Google. The section stays off the page while this list is empty. */
export const reviews: { name: string; town?: string; text: string }[] = [];

export const hero = {
  sub: 'Sprinkler installation, repair, spring start-up and winterization. Vinicios Ferrari answers the phone, inspects your yard and does the work himself.',
};

export const nav = [
  { label: 'Services', href: '/#services' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Lawn Check', href: '/#lawn-check' },
  ...(reviews.length ? [{ label: 'Reviews', href: '/#reviews' }] : []),
  { label: 'About', href: '/#about' },
  { label: 'How It Works', href: '/#steps' },
];
