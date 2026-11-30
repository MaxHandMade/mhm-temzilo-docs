// @ts-check
import { themes as prismThemes } from 'prism-react-renderer';

const PLUGIN_URL = 'https://wordpress.org/plugins/mhm-temzilo/';
const FORUM_URL = 'https://wordpress.org/support/plugin/mhm-temzilo/';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'MHM Temzilo Documentation',
  tagline: 'Service appointments for WooCommerce',
  favicon: 'img/favicon.png',

  future: {
    v4: true,
  },

  url: 'https://MaxHandMade.github.io',
  baseUrl: '/mhm-temzilo-docs/',
  organizationName: 'MaxHandMade',
  projectName: 'mhm-temzilo-docs',

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'tr', 'de', 'es', 'fr', 'pt-BR', 'it', 'nl', 'pl'],
    localeConfigs: {
      en: { label: 'English', htmlLang: 'en-US' },
      tr: { label: 'Türkçe', htmlLang: 'tr-TR' },
      de: { label: 'Deutsch', htmlLang: 'de-DE' },
      es: { label: 'Español', htmlLang: 'es-ES' },
      fr: { label: 'Français', htmlLang: 'fr-FR' },
      'pt-BR': { label: 'Português (Brasil)', htmlLang: 'pt-BR' },
      it: { label: 'Italiano', htmlLang: 'it-IT' },
      nl: { label: 'Nederlands', htmlLang: 'nl-NL' },
      pl: { label: 'Polski', htmlLang: 'pl-PL' },
    },
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/MaxHandMade/mhm-temzilo-docs/tree/main/',
        },
        // Release notes: one post per plugin release, for shop owners.
        blog: {
          routeBasePath: 'release-notes',
          blogTitle: 'Release notes',
          blogDescription: 'What changes for your shop in each MHM Temzilo release.',
          blogSidebarTitle: 'All releases',
          blogSidebarCount: 'ALL',
          showReadingTime: false,
          onUntruncatedBlogPosts: 'ignore',
          editUrl: 'https://github.com/MaxHandMade/mhm-temzilo-docs/tree/main/',
          feedOptions: { type: ['rss', 'atom'], xslt: true },
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/social-card.jpg',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        // Icon + title text, like the sibling MHM docs sites. No GitHub item: these pages are for shop owners; the
        // developer hooks reference is linked from the plugin's readme.
        title: 'MHM Temzilo',
        logo: {
          alt: 'MHM Temzilo',
          src: 'img/icon-512.png',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'docsSidebar',
            position: 'left',
            label: 'Documentation',
          },
          { to: '/release-notes', label: 'Release Notes', position: 'left' },
          { type: 'localeDropdown', position: 'right' },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Documentation',
            items: [
              { label: 'Quick start', to: '/docs/getting-started/installation' },
              { label: 'Setup wizard', to: '/docs/getting-started/setup-wizard' },
              { label: 'Managing appointments', to: '/docs/daily-use/appointments' },
            ],
          },
          {
            title: 'Reference',
            items: [
              { label: 'FAQ', to: '/docs/faq/faq' },
              { label: 'Getting help', to: '/docs/support/support' },
              { label: 'Release Notes', to: '/release-notes' },
            ],
          },
          {
            title: 'More',
            items: [
              { label: 'WordPress.org plugin page', href: PLUGIN_URL },
              { label: 'Support forum', href: FORUM_URL },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} MaxHandMade.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),

  plugins: [
    [
      '@docusaurus/plugin-client-redirects',
      // The License screen was removed in 1.1.0 (free on WordPress.org): old links land on the support page, per locale.
      { redirects: [{ from: '/docs/license-support/license', to: '/docs/support/support' }] },
    ],
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      // Every site locale is indexed (pt covers pt-BR); release notes findable.
      { hashed: true, language: ['en', 'tr', 'de', 'es', 'fr', 'pt', 'it', 'nl', 'pl'], indexBlog: true },
    ],
  ],
};

export default config;
