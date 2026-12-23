const [owner, repository] = (process.env.GITHUB_REPOSITORY || 'ctzurcanu/childrens').split('/');
const discussionUrl = process.env.DISCUSSIONS_URL || '';
if (discussionUrl && !/^https:\/\//.test(discussionUrl)) {
  throw new Error('DISCUSSIONS_URL must be an HTTPS URL.');
}

const localized = (texts) => texts[process.env.DOCUSAURUS_CURRENT_LOCALE] || texts.en;

/** @type {import('@docusaurus/types').Config} */
module.exports = function createConfig() {
const config = {
  title: localized({en: 'The Children’s International', fr: 'L’Internationale des enfants', de: 'Die Internationale der Kinder'}),
  tagline: localized({en: 'Our lives. Our voices. Our world.', fr: 'Nos vies. Nos voix. Notre monde.', de: 'Unser Leben. Unsere Stimmen. Unsere Welt.'}),
  favicon: 'img/logo.svg',
  url: process.env.SITE_URL || `https://${owner}.github.io`,
  baseUrl: process.env.BASE_URL || (repository !== `${owner}.github.io` ? `/${repository}/` : '/'),
  trailingSlash: true,
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr', 'de'],
    localeConfigs: { en: { label: 'English', htmlLang: 'en' }, fr: { label: 'Français', htmlLang: 'fr' }, de: { label: 'Deutsch', htmlLang: 'de' } },
  },
  organizationName: owner,
  projectName: repository,
  onBrokenLinks: 'throw',
  customFields: { discussionUrl },
  plugins: ['./plugins/seo'],
  presets: [['classic', {
    docs: { routeBasePath: 'about', sidebarPath: './sidebars.js' },
    blog: false,
    sitemap: { changefreq: null, priority: null },
    theme: { customCss: './src/css/custom.css' },
  }]],
  themeConfig: {
    image: 'img/social-card.png',
    metadata: [{ name: 'robots', content: 'index, follow, max-image-preview:large' }],
    colorMode: { defaultMode: 'light', disableSwitch: true, respectPrefersColorScheme: true },
    navbar: {
      title: 'THE CHILDREN’S INTERNATIONAL',
      logo: { alt: '', src: 'img/logo.svg' },
      items: [
        { type: 'localeDropdown', position: 'right' },
        { to: '/about/short/', label: 'In short', position: 'right' },
        { to: '/about/', label: 'Our ideas', position: 'right', activeBaseRegex: '/about/(?!short/|rights/)' },
        { to: '/about/rights/', label: 'Children’s rights', position: 'right' },
        { to: '/community', label: 'Get involved ↗', position: 'right', className: 'nav-join' },
      ],
    },
    footer: {
      style: 'light',
      links: [
        { title: 'Explore', items: [{ label: 'In short', to: '/about/short/' }, { label: 'Our ideas', to: '/about/' }, { label: 'Children’s rights', to: '/about/rights/' }, { label: 'Duties', to: '/about/duties/' }] },
        { title: 'Take part', items: [{ label: 'Community', to: '/community/' }, { label: 'Our institution', to: '/about/institution/about/' }] },
      ],
      copyright: 'The Children’s International · Our lives. Our voices. Our world.',
    },
  },
};
return config;
};
