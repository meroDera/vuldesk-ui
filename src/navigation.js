import { getPermalink } from './utils/permalinks';

// Single source of truth for the contact link. Every Astro page imports this.
// It was previously hardcoded in 7 files; a find-and-replace across them ate the
// `@` and shipped `mailto:contact.com` to three pages, so it lives here now.
export const CONTACT_EMAIL = 'contact@vuldesk.com';
export const PRODUCT_REVIEW_CTA = 'Get a free product review';
export const LINKEDIN_URL = 'https://www.linkedin.com/company/vuldesk-technology/';
export const COMPANY_NAME = 'Vuldesk Technologies Private Limited';

// Plain-English draft (design doc D8/9A): the buyer meets this text one click
// after the hero, so it obeys the same jargon gate as the page copy.
// Fully RFC 6068-encoded (raw spaces truncate the subject in some clients).
export const CONTACT_MAILTO =
  `mailto:${CONTACT_EMAIL}` +
  `?subject=${encodeURIComponent('Free product review')}` +
  `&body=${encodeURIComponent(
    [
      'Hi Vuldesk,',
      '',
      'I’d like a free product review. Here’s my product (public link or short description):',
      '',
      '',
    ].join('\r\n')
  )}`;

export const footerData = {
  secondaryLinks: [
    { text: 'Terms', href: getPermalink('/terms') },
    { text: 'Privacy', href: getPermalink('/privacy') },
  ],
  socialLinks: [
    {
      ariaLabel: 'LinkedIn',
      icon: 'tabler:brand-linkedin',
      href: LINKEDIN_URL,
    },
    {
      ariaLabel: 'Twitter',
      icon: 'tabler:brand-twitter',
      href: 'https://twitter.com/vuldesk_tech',
    },
  ],
  footNote: `
    © 2026 ${COMPANY_NAME}. All rights reserved.
  `,
};
