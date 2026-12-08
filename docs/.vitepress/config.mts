import { defineConfig, type DefaultTheme, type HeadConfig } from 'vitepress'
import container from 'markdown-it-container'
import taskLists from 'markdown-it-task-lists'
import structure from './generated/structure.json' with { type: 'json' }
import pages from './generated/pages.json' with { type: 'json' }

const SITE = 'https://learn.fecine.ai'
const TITLE = 'FECINE ACADEMY'
const DESCRIPTION =
  '마지막 용맥 90초 예고편을 만들며 이야기와 연출을 배우고 자신의 작품으로 이어가는 입문 교재.'

const planned = new Set(pages.filter((p) => p.status === 'planned').map((p) => p.link))
const item = (text: string, link: string): DefaultTheme.SidebarItem => ({
  text: planned.has(link) ? `${text} · 작성 예정` : text,
  link,
})

const sidebar: DefaultTheme.SidebarItem[] = [
 {text:'시작하기',items:[item('프롤로그','/v1/book/00'),item('교재 시작 안내','/guide/start'),item('마지막 용맥 90초 예고편','/guide/project'),item('목차와 학습 경로','/v1/about/curriculum')]},
 ...structure.parts.map(p=>({text:p.code+' '+p.name,collapsed:true,items:p.chapters.map(c=>item(c.title,c.link))})),
 {text:'실습 자료',items:[item('원작과 예제의 제공 상태','/v1/resources/source-pack'),item('워크북과 90초 편집 예시','/v1/resources/workbook'),item('문 앞 장면 네 컷','/v1/resources/image-references'),item('프롬프트 작성 틀','/v1/resources/prompts'),item('첫 시도와 수정본 비교','/v1/resources/comparison'),item('완료 체크리스트','/v1/resources/checklists'),item('다운로드','/v1/resources/downloads')]},
 {text:'온라인 보충 안내',collapsed:true,items:[item('FECINE 제작 단계','/guide/service'),item('열람과 제작 비용','/guide/free'),item('영상 제작 기초','/v1/foundations/'),item('AI 제작의 기초','/v1/ai-basics/'),item('모델 선택','/v1/models/'),item('용어집','/v1/appendix/c-glossary'),item('참고문헌과 집필 근거','/v1/resources/research')]},
 {text:'교재 정보',collapsed:true,items:[item('책 소개','/v1/about/book'),item('개정 기록','/about/versions'),item('원고 현황','/about/status'),item('출판 전 확인','/about/verification'),item('수업 진행','/v1/instructor/'),item('제작 예산','/v1/instructor/budget'),item('본문 작성 기준','/about/template')]}
]

export default defineConfig({
  lang: 'ko-KR',
  title: TITLE,
  titleTemplate: `:title | ${TITLE}`,
  description: DESCRIPTION,
  cleanUrls: false,
  lastUpdated: true,
  metaChunk: true,
  sitemap: { hostname: SITE, transformItems: (items) => items.filter(item => !/^v1\/(chapters\/|models\/video\/|parts\/part-0[78]\.html)/.test(item.url)) },
  srcExclude: ['**/README.md', 'public/**'],

  head: [
    // Light is the default; a reader's own choice (the toggle) is kept in localStorage.
    ['script', {}, `try{if(!localStorage.getItem('vitepress-theme-appearance'))localStorage.setItem('vitepress-theme-appearance','light')}catch(e){}`],
    ['link', { rel: 'icon', href: '/favicon.ico', sizes: '48x48' }],
    ['link', { rel: 'apple-touch-icon', href: '/brand/mark.png' }],
    ['meta', { name: 'theme-color', content: '#7A4DFF' }],
    ['meta', { property: 'og:site_name', content: TITLE }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'ko_KR' }],
    ['meta', { property: 'og:image', content: `${SITE}/brand/og-20260921-v2.png` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  ],

  transformHead({ pageData }) {
    if (pageData.isNotFound) return [['meta', { name: 'robots', content: 'noindex' }]]
    const path = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '.html')
    const url = `${SITE}/${path}`
    const title = pageData.frontmatter.title ? `${pageData.frontmatter.title} | ${TITLE}` : TITLE
    const desc = pageData.frontmatter.description || DESCRIPTION
    const head: HeadConfig[] = [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: desc }],
    ]
    if (pageData.frontmatter.status === 'planned' || pageData.frontmatter.legacy) head.push(['meta', { name: 'robots', content: 'noindex' }])
    return head
  },

  markdown: {
    image: { lazyLoading: true },
    // The default slugify uses NFKD, which splits Hangul into jamo and breaks
    // hand-written Korean anchors (#a-1-영상-모델). Keep composed Hangul.
    anchor: {
      slugify: (s: string) =>
        s
          .normalize('NFC')
          .trim()
          .toLowerCase()
          .replace(/[\s ]+/g, '-')
          .replace(/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~·—–]+/g, '-')
          .replace(/-{2,}/g, '-')
          .replace(/^-+|-+$/g, '')
          .replace(/^(\d)/, '_$1'),
    },
    config(md) {
      md.use(taskLists, { enabled: false, label: true })
      for (const [name, title] of [
        ['cost', 'COST'],
        ['check', 'CHECK'],
      ]) {
        md.use(container, name, {
          render(tokens: any[], idx: number) {
            const t = tokens[idx]
            if (t.nesting === 1) {
              const label = t.info.trim().slice(name.length).trim() || title
              return `<div class="${name} custom-block"><p class="custom-block-title">${md.utils.escapeHtml(label)}</p>\n`
            }
            return '</div>\n'
          },
        })
      }
    },
  },

  themeConfig: {
    logo: { src: '/brand/mark.png', alt: 'FECINE' },
    siteTitle:
      '<span class="brand-wordmark" role="img" aria-label="FECINE"></span><span class="brand-divider" aria-hidden="true">|</span><span class="brand-sub">ACADEMY</span>',
    nav: [
      { text: '교재', link: '/v1/parts/part-01', activeMatch: '^/v1/(parts|book)/' },
      {
        text: '기초 이론',
        items: [
          { text: '영상 제작 기초', link: '/v1/foundations/' },
          { text: 'AI 기술 기초', link: '/v1/ai-basics/' },
          { text: 'AI 모델 가이드', link: '/v1/models/' },
        ],
        activeMatch: '^/v1/(foundations|ai-basics|models)/',
      },
      { text: '실습 자료실', link: '/v1/resources/', activeMatch: '^/v1/resources/' },
      { text: '부록', link: '/v1/appendix/', activeMatch: '^/v1/appendix/' },
      {
        text: '교재 정보',
        items: [
          { text: '변경 이력', link: '/about/versions' },
          { text: '집필 현황', link: '/about/status' },
          { text: '확인이 필요한 항목', link: '/about/verification' },
          { text: '강사 가이드', link: '/v1/instructor/' },
          { text: '수업 예산 짜기', link: '/v1/instructor/budget' },
        ],
      },
    ],
    sidebar: { '/': sidebar },
    outline: { level: [2, 3], label: '이 페이지의 목차' },
    docFooter: { prev: '이전', next: '다음' },
    lastUpdated: { text: '최종 수정', formatOptions: { dateStyle: 'medium', timeStyle: undefined } },
    returnToTopLabel: '맨 위로',
    sidebarMenuLabel: '목차',
    darkModeSwitchLabel: '화면 모드',
    lightModeSwitchTitle: '밝은 화면으로',
    darkModeSwitchTitle: '어두운 화면으로',
    langMenuLabel: '언어',
    externalLinkIcon: true,
    notFound: {
      title: '페이지를 찾을 수 없습니다',
      quote: '주소가 바뀌었거나 아직 작성되지 않은 페이지입니다.',
      linkText: '처음으로',
      linkLabel: '처음으로 가기',
    },
    footer: {
      message:
        '누구나 무료로 열람할 수 있는 <a href="https://fecine.ai" target="_blank" rel="noopener">FECINE</a> 공식 교재입니다.',
      copyright: '© 2026 AIIR Inc.',
    },
    search: {
      provider: 'local',
      options: {
        _render(src, env, md) {
          const html = md.render(src, env)
          return env.frontmatter?.legacy ? '' : html
        },
        translations: {
          button: { buttonText: '교재 검색', buttonAriaLabel: '교재 검색' },
          modal: {
            displayDetails: '자세히 보기',
            resetButtonTitle: '검색어 지우기',
            backButtonTitle: '닫기',
            noResultsText: '검색 결과가 없습니다',
            footer: { selectText: '이동', navigateText: '선택', closeText: '닫기' },
          },
        },
        miniSearch: {
          searchOptions: { prefix: true, fuzzy: 0.1, boost: { title: 4, text: 2, titles: 1 } },
        },
      },
    },
  },
})
