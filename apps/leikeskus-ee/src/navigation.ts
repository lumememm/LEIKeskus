import { getPermalink, getBlogPermalink } from '~/utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'Avaleht',
      href: getPermalink('/'),
    },
    {
      text: 'Teenused',
      href: getPermalink('/services'),
    },
    {
      text: 'Hinnakiri',
      href: getPermalink('/pricing'),
    },
    {
      text: 'Meist',
      href: getPermalink('/about'),
    },
    {
      text: 'Blogi',
      href: getBlogPermalink(),
    },
    {
      text: 'Kontakt',
      href: getPermalink('/contact'),
    },
  ],
  actions: [{ text: 'Võta ühendust', href: getPermalink('/contact') }],
};

export const footerData = {
  links: [
    {
      title: 'Leikeskus',
      links: [
        { text: 'Teenused', href: getPermalink('/services') },
        { text: 'Hinnakiri', href: getPermalink('/pricing') },
        { text: 'Meist', href: getPermalink('/about') },
      ],
    },
    {
      title: 'Info',
      links: [
        { text: 'Blogi', href: getBlogPermalink() },
        { text: 'Kontakt', href: getPermalink('/contact') },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Tingimused', href: getPermalink('/terms') },
    { text: 'Privaatsuspoliitika', href: getPermalink('/privacy') },
  ],
  socialLinks: [],
  footNote: `
    © ${new Date().getFullYear()} Leikeskus · Kõik õigused kaitstud.
  `,
};
