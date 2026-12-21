import type { IconMap, SocialLink, Site } from '@/types'

export const SITE: Site = {
  title: 'wakareno3',
  description:
    'Lin 的个人博客',
  href: 'https://wakareno3.cv',
  author: 'Lin',
  locale: 'zh-CN',
  featuredPostCount: 2,
  postsPerPage: 3,
}

export const NAV_LINKS: SocialLink[] = [
  {
    href: '/blog',
    label: 'blog',
  },
  {
    href: '/authors',
    label: 'authors',
  },
  {
    href: '/uses',
    label: 'uses',
  },
  {
    href: '/media',
    label: 'media',
  },
  {
    href: '/about',
    label: 'about',
  },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    href: 'https://x.com/l_murasame',
    label: 'Twitter',
  },
  {
    href: 'https://wakareno3.cv',
    label: 'Website',
  },
  {
    href: 'mailto:wakareno3@gmail.com',
    label: 'Email',
  },
  {
    href: '/rss.xml',
    label: 'RSS',
  },
]

export const ICON_MAP: IconMap = {
  Website: 'lucide:globe',
  GitHub: 'lucide:github',
  LinkedIn: 'lucide:linkedin',
  Twitter: 'lucide:twitter',
  Email: 'lucide:mail',
  RSS: 'lucide:rss',
}
