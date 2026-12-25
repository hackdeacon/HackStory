import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  // appearance: false,
  title: "hackstory",
  titleTemplate: false,
  description: "hackstory",
  cleanUrls: true,
  lastUpdated: false,
  lang: 'zh',
  head: [
    ['link', { rel: 'icon', href: '/hackstory.webp' }],
    ['link', { rel: 'apple-touch-icon', href: '/hackstory.webp' }],
    ['link', { rel: 'preconnect', href: 'https://rz.hackdeacon.cn' }],
    ['link', { rel: 'preconnect', href: 'https://rz.hackstory.cn' }],
    ['link', { rel: 'dns-prefetch', href: 'https://rz.hackdeacon.cn' }],
    ['link', { rel: 'dns-prefetch', href: 'https://rz.hackstory.cn' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:site', content: '@hackdeacon' }],
    ['meta', { name: 'twitter:title', content: 'HackStory' }],
    ['meta', { name: 'twitter:description', content: '黑胶故事' }],
    ['meta', { name: 'twitter:image', content: 'https://rz.hackstory.cn/hotlink-ok/hackstory-x-card.png' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'HackStory' }],
    ['meta', { property: 'og:description', content: '黑胶故事' }],
    ['meta', { property: 'og:image', content: 'https://rz.hackstory.cn/hotlink-ok/hackstory-x-card.png' }]
  ],
  markdown: {
    image: {
      // 默认禁用；设置为 true 可为所有图片启用懒加载。
      lazyLoading: true
    }
  },
  sitemap: {
    hostname: 'https://hackstory.cn'
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    siteTitle: 'HackStory',
    logo: '/hackstory.webp',
    footer: {
      message: 'hackdeacon',
      copyright: 'Copyright © 2026 Ringo. All rights reserved.'
    },

    nav: [
      // { text: 'Home', link: '/' },
      {
        text: 'Timeline',
        items: [
          { text: '2025', link: '/2025' },
          { text: '2026', link: '/2026' },
          { text: 'AI 2026', link: '/AI-2026' },
        ]
      },
      // { text: 'About', link: '/about' }
    ],

    sidebar: {
      '/': [
        {
          text: '黑胶故事',
          collapsed: false,
          items: [
            { text: '贰零贰伍', link: '/2025' },
            { text: '贰零贰陆', link: '/2026' },
          ]
        }
      ]
    },

    socialLinks: [
      // { icon: 'valorant', link: 'https://github.com/hackdeacon' },
      { icon: 'twitter', link: 'https://x.com/hackdeacon' },
      // { icon: 'gmail', link: 'mailto:hackdeacon@gmail.com' },
    ],

    // editLink: {
    //   pattern: 'https://github.com/hackdeacon/HackStory/edit/main/:path',
    //   text: 'Edit this page on GitHub'
    // }
  }
})
