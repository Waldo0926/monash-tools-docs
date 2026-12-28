// Copy for the tools page (/tools/). One section per tool: what it is, the facts, how to get it.
// The demo panels are samples; anything that looks like data is labelled as such on the page.

import type { Lang } from './landing';

const AI_EN = 'Install Monash Study Kit for me. The steps are here: https://docs.sxwen.com/agents/study-kit.md';
const AI_ZH = '帮我安装 Monash Study Kit，步骤在这里：https://docs.sxwen.com/agents/study-kit.md';

type Tool = {
  id: string;
  name: string;
  h2: string;
  desc: string;
  spec: [string, string][];
  cmd?: string;
  links: [string, string][];
  tabs: string[];
  note: string;
};

export const toolsPage: Record<Lang, { title: string; description: string; h1a: string; h1b: string; lead: string; copy: string; tools: Tool[] }> = {
  en: {
    title: 'Tools · Monash Student Tools',
    description: 'Every tool on one page: what it does, what it needs, and how to start.',
    h1a: 'Every tool',
    h1b: 'on one page',
    lead: 'What each tool does, what it needs, and the one thing to do to start. The panels on the right show what you will see.',
    copy: 'Copy',
    tools: [
      {
        id: 'study-kit',
        name: 'Study Kit',
        h2: 'Ask your AI about your Moodle and Ed',
        desc: 'Syncs your own Moodle and Ed to your computer, read-only, and lets your AI app search them. Ask what is due, what changed this week, which slide covers a topic, or what the marker said about your assignment. It can also package a whole unit\'s materials as PDF or Markdown. School mail and attendance are optional, and anything it changes there waits until you confirm the full preview. The same data works from the terminal with no AI at all.',
        spec: [['Install', 'Ask your AI, or one command'], ['Version', '1.26.0'], ['Works with', 'Claude, Codex (also in the ChatGPT app), Cursor, VS Code, Windsurf, Gemini CLI, Hermes Agent'], ['ChatGPT chat, web and phone', 'Remote mode, paid plan'], ['School mail and attendance', 'Optional'], ['Runs on', 'macOS, Windows, Linux'], ['Licence', 'MIT']],
        cmd: AI_EN,
        links: [['Guide', 'study-kit/'], ['ChatGPT', 'study-kit/chatgpt/'], ['GitHub', 'https://github.com/Waldo0926/monash-study-kit'], ['PyPI', 'https://pypi.org/project/monash-study-kit/']],
        tabs: ['Whole-course export', 'In an AI app'],
        note: 'Study Kit 1.26.0, captured 28 December 2026. Actual offline export using synthetic data; includes a missing attachment and an unauthorized Google link.',
      },
      {
        id: 'monash-hub',
        name: 'Monash Hub',
        h2: 'Look up units, degrees and marks',
        desc: 'Look up a unit, find electives with no exam or no prerequisite, see what a degree is made of, lay out a course map checked against offerings and requisites, work out WAM, GPA and final exam targets, view your own classes, assignments and marks on My study, and check Malaysia tuition fees and key dates. Every answer links its official source.',
        spec: [['Install', 'None, add to home screen if you like'], ['Version', '1.0.0'], ['Languages', 'English, 简体中文'], ['Runs on', 'Any browser'], ['Account', 'Not needed']],
        links: [['Open Monash Hub', 'https://monashhub.secureview.tech'], ['Guide', 'monash-hub/']],
        tabs: ['WAM and GPA', 'Search'],
        note: 'Live site captured 28 December 2026. Marks are synthetic; no account data.',
      },
      {
        id: 'ed-web',
        name: 'Ed Web',
        h2: 'Read Ed faster in your browser',
        desc: 'Fetches your Ed forums into your own browser tab. Each post gets a one-line takeaway, staff answers are marked, and a whole unit\'s lesson files download as one zip. No server, no AI.',
        spec: [['Install', 'None'], ['Runs on', 'Any desktop browser'], ['Your token', 'Kept in the tab, sent only to Ed'], ['Interface', 'Chinese'], ['Licence', 'Source on GitHub']],
        links: [['Open Ed Web', 'https://monashed.secureview.tech/app/'], ['Guide', 'ed-web/'], ['GitHub', 'https://github.com/Waldo0926/ed-web']],
        tabs: ['Posts', 'Lessons'],
        note: 'Screenshots of the real page, loaded with made-up posts so no classmate posts are shown.',
      },
      {
        id: 'attendance',
        name: 'Attendance Helper',
        h2: 'Finds attendance codes, submits only what you tick',
        desc: 'A Chrome extension that reads your classes from Monash Attendance and looks for the codes in Gmail, Ed and Moodle, including codes posted as screenshots. Nothing is submitted until you tick each class you attended.',
        spec: [['Install', 'Chrome Web Store'], ['Version', '1.3.52'], ['Runs on', 'Chrome on Windows, macOS, Linux'], ['For', 'Classes on attendance.monash.edu.my'], ['Text recognition', 'On your computer']],
        links: [['Chrome Web Store', 'https://chromewebstore.google.com/detail/monash-attendance-helper/mnbkcmgkjmfngcifndchaidndhdfafcd'], ['Install guide', 'attendance/install/']],
        tabs: ['Confirm page', 'Popup'],
        note: 'Real screenshots of the extension.',
      },
      {
        id: 'wechat-bot',
        name: 'WeChat Q&A',
        h2: 'Ask questions in Chinese on WeChat',
        desc: 'Message the 马莫百科 WeChat account. Answers come from replies the owner wrote, Monash Hub and the account\'s own articles, each with a link. When it has nothing reliable, it says so and passes the question to a person.',
        spec: [['Where', 'WeChat account 马莫百科'], ['Install', 'None, just follow the account'], ['Language', 'Chinese'], ['For', 'Malaysia campus students and parents'], ['When unsure', 'Hands the question to a person']],
        links: [['Guide', 'wechat-bot/']],
        tabs: ['Not sure', 'Thanks'],
        note: 'The reply text is copied from the bot code.',
      },
    ],
  },
  zh: {
    title: '全部工具 · Monash 学生工具',
    description: '每个工具一屏：能做什么、需要什么、怎么开始',
    h1a: '全部工具',
    h1b: '都在这一页',
    lead: '每个工具能做什么、需要什么、第一步做什么，右边的面板是你实际会看到的样子',
    copy: '复制',
    tools: [
      {
        id: 'study-kit',
        name: 'Study Kit',
        h2: '让 AI 帮你查 Moodle 和 Ed',
        desc: '把你自己的 Moodle 和 Ed 只读同步到电脑上，让 AI 搜索，可以问这周要交什么、课程这周改了什么、哪页讲义讲了某个知识点、老师怎么批的你的作业，也能把整门课的资料打包成 PDF 或 Markdown，学校邮箱和考勤可选，起草邮件、签到这类操作都要你看过完整预览、确认后才执行，同样的数据在终端里也能查，完全不用 AI',
        spec: [['安装', '让 AI 装，或者一条命令'], ['版本', '1.26.0'], ['能接的 AI', 'Claude、Codex（含 ChatGPT 桌面版里的）、Cursor、VS Code、Windsurf、Gemini CLI、Hermes Agent'], ['ChatGPT 聊天（含手机）', '要远程模式和付费会员'], ['学校邮箱和考勤', '可选'], ['运行在', 'macOS、Windows、Linux'], ['许可证', 'MIT']],
        cmd: AI_ZH,
        links: [['说明', 'study-kit/'], ['ChatGPT', 'study-kit/chatgpt/'], ['GitHub', 'https://github.com/Waldo0926/monash-study-kit'], ['PyPI', 'https://pypi.org/project/monash-study-kit/']],
        tabs: ['整课资料导出', '在 AI 里'],
        note: 'Study Kit 1.26.0，2026-12-28 截图，合成资料的实际离线导出，含一个缺失附件和未授权 Google 链接',
      },
      {
        id: 'monash-hub',
        name: 'Monash Hub',
        h2: '查课、查学位、算成绩',
        desc: '查课、找没考试或不用先修的选修课、看学位由哪些课组成、排选课计划并自动对照开课和先修要求、算 WAM、GPA 和期末目标分、在「我的 Monash」看自己的课表和作业、查马来西亚学费和重要日期，每个答案都附官方出处',
        spec: [['安装', '不用装，想要可以加到主屏幕'], ['版本', '1.0.0'], ['语言', 'English、简体中文'], ['运行在', '任何浏览器'], ['账号', '不需要']],
        links: [['打开 Monash Hub', 'https://monashhub.secureview.tech'], ['说明', 'monash-hub/']],
        tabs: ['WAM 和 GPA', '搜索'],
        note: '2026-12-28 线上网站截图，成绩为示例，不含账号数据',
      },
      {
        id: 'ed-web',
        name: 'Ed Web',
        h2: '在浏览器里快速看 Ed',
        desc: '把 Ed 论坛抓到你自己的浏览器标签页里，每帖一句话概括，老师的回答单独标出来，整门课的课件一键打包成 zip，没有服务器，也不用 AI',
        spec: [['安装', '不用装'], ['运行在', '任何电脑浏览器'], ['令牌', '只存在标签页里，只发给 Ed'], ['界面', '中文'], ['源码', 'GitHub 公开']],
        links: [['打开 Ed Web', 'https://monashed.secureview.tech/app/'], ['说明', 'ed-web/'], ['GitHub', 'https://github.com/Waldo0926/ed-web']],
        tabs: ['帖子', '课程内容'],
        note: '真实页面截图，帖子是编的，不放同学的真实帖子',
      },
      {
        id: 'attendance',
        name: '签到助手',
        h2: '帮你找签到码，只提交你勾选的课',
        desc: 'Chrome 扩展，从 Monash Attendance 读你的课，再去 Gmail、Ed、Moodle 找签到码，截图里的码也能认，你逐节勾选确认上过课之前，什么都不会提交',
        spec: [['安装', 'Chrome 应用商店'], ['版本', '1.3.52'], ['运行在', 'Windows、macOS、Linux 上的 Chrome'], ['适用', 'attendance.monash.edu.my 的课'], ['文字识别', '在你电脑上跑']],
        links: [['Chrome 应用商店', 'https://chromewebstore.google.com/detail/monash-attendance-helper/mnbkcmgkjmfngcifndchaidndhdfafcd?hl=zh-CN'], ['安装说明', 'attendance/install/']],
        tabs: ['确认页', '弹窗'],
        note: '扩展的真实截图',
      },
      {
        id: 'wechat-bot',
        name: '公众号问答',
        h2: '在微信里用中文提问',
        desc: '给马莫百科公众号发消息，答案来自号主写的回答、Monash Hub 和公众号自己的文章，都附链接，没有可靠资料时直接说，并转给真人',
        spec: [['在哪', '微信公众号 马莫百科'], ['安装', '不用装，关注就行'], ['语言', '中文'], ['适用', '马来西亚校区的同学和家长'], ['拿不准时', '转给真人回答']],
        links: [['说明', 'wechat-bot/']],
        tabs: ['拿不准时', '道谢'],
        note: '回复原文取自机器人代码',
      },
    ],
  },
};
