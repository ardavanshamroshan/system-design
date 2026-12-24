import type { DefaultTheme } from 'vitepress'
import free from './access/free-paths.json'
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

export default {
  title: 'System Design', description: 'System design and software architecture documentation',
  sidebar: enSidebar, nav: enNav,
  fa: { title: 'طراحی سیستم', description: 'مستندات طراحی سیستم و معماری نرم‌افزار', sidebar: faSidebar, nav: faNav }
}
