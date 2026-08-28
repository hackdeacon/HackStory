---
layout: doc
editLink: false
outline: 2
title: 关于
lastUpdated: false
navbar: true
sidebar: false
aside: left
footer: false
---

<!-- Team -->
<script setup>
import { VPTeamMembers } from 'vitepress/theme'

const members = [
  // {
  //   avatar: 'https://www.github.com/hackdeacon.png',
  //   name: '黑衣执事',
  //   title: 'hackdeacon',
  //   links: [
  //     { icon: 'x', link: 'https://twitter.com/hackdeacon' }
  //   ]
  // },
  {
    avatar: 'https://rz.hackstory.cn/humation.webp',
    name: '天麟',
    title: 'Tim Ringo',
    links: [
      { icon: 'maildotru', link: 'mailto:hackdeacon@gmail.com' },
      { icon: 'github', link: 'https://github.com/hackdeacon' },
      { icon: 'x', link: 'https://twitter.com/hackdeacon' },
      { icon: 'bilibili', link: 'https://twitter.com/hackdeacon' },
      { icon: 'youtube', link: 'https://twitter.com/hackdeacon' },
    ]
  }
]

const hackmates = [
  {
    avatar: 'https://www.github.com/hackdeacon.png',
    name: 'hackdeacon',
    title: 'Life, Work',
    links: [
      { icon: 'github', link: 'https://github.com/hackdeacon' },
      // { icon: 'hexo', link: 'https://himicos.com' }
    ]
  },
  {
    avatar: 'https://www.github.com/himicoswilson.png',
    name: 'HimiCos',
    title: 'Exploring programming & AI',
    links: [
      { icon: 'github', link: 'https://github.com/himicoswilson' },
      // { icon: 'hexo', link: 'https://himicos.com' }
    ]
  },
  // {
  //   avatar: 'https://rz.hackstory.cn/trae.png',
  //   name: 'TRAE',
  //   title: 'The Real AI Engineer',
  //   links: [
  //     { icon: 'trae', link: 'https://trae.ai/' }
  //   ]
  // },
  {
    avatar: 'https://rz.hackstory.cn/opencode.webp',
    name: 'OpenCode',
    title: 'The open source coding agent',
    links: [
      { icon: 'opencode', link: 'https://opencode.ai/' }
    ]
  },
]

const timeline = [
  {
    avatar: 'https://rz.hackstory.cn/avatar/nRYOBtgo.webp',
    name: '龙湖区金英学校',
    title: '2013 - 2020',
    links: [
      { icon: 'github', link: 'https://himicos.com' }
    ]
  },
  {
    avatar: 'https://bu.dusays.com/2025/05/19/682b187d27602.jpg',
    name: '汕头市下蓬中学',
    title: '2020 - 2023',
    links: [
      { icon: 'x', link: 'https://grok.com' }
    ]
  },
  {
    avatar: 'https://bu.dusays.com/2025/05/19/682b187d0da7f.jpg',
    name: '广东科学技术职业学院',
    title: '2023 - 2026',
    links: [
      { icon: 'x', link: 'https://grok.com' }
    ]
  }
]

const acknowledgements = [
  {
    avatar: 'https://p3-pc.douyinpic.com/img/aweme-avatar/tos-cn-avt-0015_42c42ce18228eb0e3ea8f072d2b32625~c5_300x300.jpeg',
    name: 'guigui',
    title: 'Friends since 2017',
    links: [
      { icon: 'valorant', link: '/' }
    ]
  },
  {
    avatar: 'https://www.github.com/himicoswilson.png',
    name: 'HimiCos',
    title: 'Friends since 2018',
    links: [
      { icon: 'twitter', link: 'https://github.com/himicoswilson' }
    ]
  },
  {
    avatar: 'https://bu.dusays.com/2025/05/22/682e04a03b413.jpg',
    name: 'OpenAI',
    title: '2023',
    links: [
      { icon: 'openai', link: 'https://chatgpt.com' }
    ]
  },
  {
    avatar: 'https://bu.dusays.com/2025/05/19/682b1b2de306e.webp',
    name: 'Grok',
    title: '2025',
    links: [
      { icon: 'x', link: 'https://grok.com' }
    ]
  }
]
</script>

# Hi, I'm Ringo 👋🏻

<VPTeamMembers size="small" :members />

## 🧑🏻‍💻 Whoami

- Vibe Coder 💻
- 科技数码爱好者 📸
- 自媒体内容创作者 📝

## ✨ Skills

- **前端** <Badge class="green" text="Vue" style="background-color:#10B98124; color:#299764;" />
- **后端** <Badge type="danger" text="Node.js" />
- **创作** <Badge type="tip" text="Premiere Pro" /> <Badge type="tip" text="Lightroom" />
- **技能** <Badge type="warning" text="Photograph" /> <Badge type="warning" text="Vibe Coding" />
- **学习中** <Badge type="info" text="React" /> <Badge type="info" text="TypeScript" /> <Badge type="info" text="Rust" /> <Badge type="info" text="Swift" />

## 🌱 Exploring
- 职业规划
- 攒钱

::: tip 个人主页
[hackdeacon.cn](https://hackdeacon.cn)
:::

::: warning WeChat Mini Program
[Valorant Esports Wiki](https://bu.dusays.com/2025/05/16/6826a88a52501.png) (Demo)
:::

## 🐈‍⬛ Codemates

<VPTeamMembers size="small" :members="hackmates" />

## 💕 Motto
::: danger 皆为悦己而作
**Love Yourself, Wholeheartedly.** 
:::

## 🦄 MBTI
::: info Mediator 🦋
<h1 style="color:#32A478;font-weight:800">INFP</h1>

理想主义的探索者，追求内心的真实与世界的美好。  
喜欢沉思、创作、表达自我，也乐于共情和倾听他人。

![infp](https://img.hackstory.cn/file/mediator.svg)
:::

<!-- ## 💌 Links

| Platform | Channel |
| :---: | :--- |
| 📧 Email | ringo@hackdeacon.cn |
| 🐱 GitHub | [hackdeacon](https://github.com/hackdeacon) |
| 🐦 Twitter | [@hackdeacon](https://x.com/hackdeacon) |
| 📺 Bilibili | [黑衣执事](https://space.bilibili.com/287107582) |
| ▶️ YouTube | [@黑衣执事](https://www.youtube.com/@hackdeacon) | -->

---

<br>

# 🌀 无限进步

::: info 🌱 为什么建站？
建立这个网站，是为了记录自己的学习过程、技术积累与成长轨迹。相比碎片化的社交平台，我更希望有一个结构清晰、内容可控的空间，长期沉淀对编程、创作和生活的思考。
:::

::: warning 📤 输出
碎片内容可以刷完就忘，真正的成长需要反思与整理。建站是我对 **「输出倒逼输入」** 理念的践行，也是希望通过文字和作品，留下一些自己走过的痕迹，也许能对某个和我一样在探索路上的人，带来一点帮助。
:::

::: danger 📝 记录
我是一个正在成长的学生，建这个站一方面是练手项目，另一方面是希望记录自己的学习过程。无论是代码笔记、踩过的坑，还是生活中的一些想法，我都希望能写下来，未来回头看看，也许就是成长的见证。
:::

::: tip 🫶 热爱 
在信息快速变化的时代，我一直想拥有一个属于自己的 **「数字栖息地」**。这个小破站既是我的博客，也是我作品的展示平台。它代表我的节奏、审美与思考，不依赖平台算法，不担心内容消失，只属于我自己。
:::

::: details 鸣谢 ❤️
<VPTeamMembers size="small" :members="acknowledgements" />
<br>
:::