export const site = {
  name: 'Longboards Wraps & Bowls',
  shortName: 'Longboards',
  tagline: 'Hang Loose, Eat Longboards',
  description:
    'Surf-shack wraps and bowls with the flavors of Hawaii, California, Japan, China and Mexico. Eight shacks across the Kansas City area, Lawrence and St. Joseph.',
  /** Production URL of the live site. Used for canonical links, Open Graph and the sitemap. */
  url: 'https://longboardswrapsandbowls.com',
  colors: { orange: '#F0843A', pink: '#E62D73', navy: '#262466' },
  social: {
    instagram: 'https://www.instagram.com/longboardswb/',
    facebook: 'https://www.facebook.com/LONGBOARDS816/',
    twitter: 'https://twitter.com/longboardskc',
  },
  giftCardsUrl: 'https://www.toasttab.com/longboards-wraps-op-8775-w-95th-st/giftcards',
  checkBalanceUrl: 'https://www.toasttab.com/longboards-wraps-op-8775-w-95th-st/findcard',
  cateringOrderUrl: 'https://longboards.flexcateringhq.com/',
  cateringContactUrl: 'https://longboards.flexcateringhq.com/contact-us',
  /** Ordering site the old pages used for the Shaka Energy / Shaka Pop / sauce bottle buttons. */
  retailOrderUrl: 'https://order.longboardswrapsandbowls.com/',
  votes: { count: '366,000', title: 'Best Take Out in KC' },
  /** Optional endpoint for the Contact and Careers forms (set PUBLIC_FORM_ENDPOINT). */
  formEndpoint: (import.meta.env.PUBLIC_FORM_ENDPOINT as string | undefined)?.trim() || '',
} as const;

export const nav = [
  { href: '/menu/', label: 'Menu', icon: 'menu', primary: true },
  { href: '/locations/', label: 'Locations', icon: 'locations', primary: true },
  { href: '/catering/', label: 'Catering', icon: 'catering', primary: true },
  { href: '/shop/', label: 'Shop', icon: 'shop', primary: false },
  { href: '/about/', label: 'About', icon: 'about', primary: false },
  { href: '/careers/', label: 'Careers', icon: 'careers', primary: false },
  { href: '/contact/', label: 'Contact', icon: 'contact', primary: false },
] as const;
