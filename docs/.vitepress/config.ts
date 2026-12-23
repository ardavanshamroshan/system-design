import { persianMarkdown } from './theme/bidi.mjs'
import { defineConfig, type DefaultTheme } from 'vitepress'
import free from '../access/free-paths.json'

const base = process.env.DOCS_BASE || '/system-design/'
const authorFooterEn =
  'Built by <a href="https://ardavanshamroshan.ir" target="_blank" rel="noopener">Ardavan ShamRoshan</a> · <a href="https://github.com/ardavanshamroshan" target="_blank" rel="noopener">GitHub</a>'

const authorFooterFa =
  'ساخته‌شده توسط <a href="https://ardavanshamroshan.ir" target="_blank" rel="noopener">Ardavan ShamRoshan</a> · <a href="https://github.com/ardavanshamroshan" target="_blank" rel="noopener">GitHub</a>'


const tracks = [
  ['Start here', 'شروع', [
    ['/labs/notification', 'Notification lab', 'آزمایش یادآور'],
    ['/database/transactions-acid', 'Transactions', 'تراکنش‌ها'],
    ['/handbook/', 'Service handbook', 'راهنمای سرویس‌ها'],
  ]],
  ['Design', 'طراحی', [
    ['/design/principles', 'Design principles', 'اصول طراحی'],
    ['/design/architecture-styles', 'Architecture', 'معماری'],
    ['/design/design-patterns', 'Patterns', 'الگوهای طراحی'],
  ]],
  ['Algorithms and review', 'الگوریتم و مرور', [
    ['/fundamentals/algorithm-analysis', 'Analysis', 'تحلیل الگوریتم'],
    ['/fundamentals/big-o', 'Big O', 'نماد Big O'],
    ['/interview/', 'Interview questions', 'پرسش‌های مصاحبه'],
    ['/resources/references', 'References', 'منابع'],
  ]],
] as const

function lessons(fa: boolean): DefaultTheme.SidebarItem[] {
  return tracks.map(([en, faTitle, pages]) => ({
    text: fa ? faTitle : en,
    items: pages.filter(([link]) => free.paths.includes(link)).map(([link, title, translation]) => ({
      text: fa ? translation : title, link: (fa ? '/fa' : '') + link,
    })),
  }))
}
const enSidebar = lessons(false)
enSidebar[1].items!.push(
  { text: 'GoF and SOLID', link: '/design/gof/' },
  { text: 'Single responsibility', link: '/design/gof/solid/srp' },
  { text: 'Factory Method', link: '/design/gof/creational/factory-method' },
)
const faSidebar = lessons(true)
faSidebar[1].items!.push(
  { text: 'الگوهای طراحی و SOLID', link: '/fa/design/gof/' },
  { text: 'اصل مسئولیت واحد', link: '/fa/design/gof/solid/srp' },
  { text: 'روش کارخانه', link: '/fa/design/gof/creational/factory-method' },
)

const enNav: DefaultTheme.NavItem[] = [
  { text: 'Free lab', link: '/labs/notification' },
  { text: 'Interview Q&A', link: '/interview/' },
  { text: 'Handbook', link: '/handbook/' },
  { text: 'GitHub', link: 'https://github.com/ardavanshamroshan/system-design' },
]

const faNav: DefaultTheme.NavItem[] = [
  { text: 'تمرین رایگان', link: '/fa/labs/notification' },
  { text: 'بانک سؤال', link: '/fa/interview/' },
  { text: 'راهنمای اجرا', link: '/fa/handbook/' },
  { text: 'GitHub', link: 'https://github.com/ardavanshamroshan/system-design' },
]

export default defineConfig({
  // Only load the lesson the reader opens, even when the sidebar is long.
  router: { prefetchLinks: false },
  ignoreDeadLinks: false,
  title: 'System Design',
  description: 'System design and software architecture documentation',
  base,
  themeConfig: {
    search: { provider: 'local', options: { detailedView: true, disableQueryPersistence: true } },
  },
  appearance: 'light',
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['link', { rel: 'stylesheet', href: `${base}library/site.min.css?v=fa2` }],
    ['link', { rel: 'icon', href: `${base}library/marks/systems-32.png`, sizes:'32x32', type:'image/png' }],
    ['link', { rel: 'icon', href: `${base}library/marks/systems.svg`, sizes:'any', type:'image/svg+xml' }],
    ['link', { rel: 'apple-touch-icon', href: `${base}library/marks/systems-180.png` }],
    ['meta', { name: 'theme-color', content: '#ba3021' }],
  ],

  markdown: {
    config: persianMarkdown,
    theme: {
      light: 'github-light-high-contrast',
      dark: 'github-dark',
    },
    lineNumbers: true,
  },

  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      title: 'System Design',
      description: 'System design and software architecture documentation',
      themeConfig: {
        logo: '/library/marks/systems.svg',
        siteTitle: 'System Design',
        outline: {
          label: 'On this page',
          level: [2, 3],
        },
        search: {
          provider: 'local',
          options: {
            disableQueryPersistence: true,
            detailedView: true,
          },
        },
        nav: enNav,
        socialLinks: [
          { icon: 'github', link: 'https://github.com/ardavanshamroshan/system-design' },
        ],
        sidebar: enSidebar,
        footer: {
          message: authorFooterEn,
          copyright: 'Educational docs — free to learn and share',
        },
      },
    },
    fa: {
      label: 'فارسی',
      lang: 'fa-IR',
      dir: 'rtl',
      title: 'طراحی سیستم',
      description: 'مستندات طراحی سیستم و معماری نرم‌افزار',
      themeConfig: {
        logo: '/library/marks/systems.svg',
        siteTitle: 'طراحی سیستم',
        outline: {
          label: 'در این صفحه',
          level: [2, 3],
        },
        search: {
          provider: 'local',
          options: {
            disableQueryPersistence: true,
            detailedView: true,
            translations: {
              button: { buttonText: 'جستجو', buttonAriaLabel: 'جستجو' },
              modal: {
                displayDetails: 'نمایش جزئیات',
                resetButtonTitle: 'پاک کردن',
                backButtonTitle: 'بازگشت',
                noResultsText: 'نتیجه‌ای نبود',
                footer: { selectText: 'انتخاب', navigateText: 'جابه‌جایی', closeText: 'بستن' },
              },
            },
          },
        },
        nav: faNav,
        socialLinks: [
          { icon: 'github', link: 'https://github.com/ardavanshamroshan/system-design' },
        ],
        sidebar: faSidebar,
        footer: {
          message: authorFooterFa,
          copyright: 'مستندات آموزشی — آزاد برای یادگیری و اشتراک',
        },
        darkModeSwitchLabel: 'ظاهر',
        lightModeSwitchTitle: 'حالت روشن',
        darkModeSwitchTitle: 'حالت تاریک',
        sidebarMenuLabel: 'منو',
        returnToTopLabel: 'بازگشت به بالا',
        langMenuLabel: 'تغییر زبان',
        lastUpdated: {
          text: 'آخرین به‌روزرسانی',
        },
        docFooter: {
          prev: 'قبلی',
          next: 'بعدی',
        },
      },
    },
  },
})
