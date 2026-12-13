---
title: 我该用哪个工具？
description: 按你的设备、想做的事、要不要安装、数据去哪儿，对比这几个工具
---

查学校公开信息用Monash Hub；查自己的Moodle和Ed用Study Kit

## 按你的设备看

<div class="devices">
<div class="device-row"><a class="device-tool" href="/zh-cn/study-kit/">Study Kit</a><p class="device-note">装在电脑上，手机通过 ChatGPT 或 Claude App 来问</p><ul class="device-chips"><li class="ok"><span aria-hidden="true">✓</span>Windows</li><li class="ok"><span aria-hidden="true">✓</span>Mac</li><li class="ok"><span aria-hidden="true">✓</span>Linux</li><li class="mid"><span aria-hidden="true">◐</span>iPhone / iPad · 要开远程模式</li><li class="mid"><span aria-hidden="true">◐</span>安卓 · 要开远程模式</li></ul></div>
<div class="device-row"><a class="device-tool" href="/zh-cn/monash-hub/">Monash Hub</a><p class="device-note">任何浏览器都能打开，手机上可以加到主屏幕</p><ul class="device-chips"><li class="ok"><span aria-hidden="true">✓</span>Windows</li><li class="ok"><span aria-hidden="true">✓</span>Mac</li><li class="ok"><span aria-hidden="true">✓</span>Linux</li><li class="ok"><span aria-hidden="true">✓</span>iPhone / iPad</li><li class="ok"><span aria-hidden="true">✓</span>安卓</li></ul></div>
<div class="device-row"><a class="device-tool" href="/zh-cn/ed-web/">Ed Web</a><p class="device-note">给电脑屏幕设计的</p><ul class="device-chips"><li class="ok"><span aria-hidden="true">✓</span>Windows</li><li class="ok"><span aria-hidden="true">✓</span>Mac</li><li class="ok"><span aria-hidden="true">✓</span>Linux</li><li class="no"><span aria-hidden="true">✕</span>iPhone / iPad (不支持)</li><li class="no"><span aria-hidden="true">✕</span>安卓 (不支持)</li></ul></div>
<div class="device-row"><a class="device-tool" href="/zh-cn/attendance/">签到助手</a><p class="device-note">电脑上的 Chrome 扩展，手机上的 Chrome 装不了扩展</p><ul class="device-chips"><li class="ok"><span aria-hidden="true">✓</span>Windows</li><li class="ok"><span aria-hidden="true">✓</span>Mac</li><li class="ok"><span aria-hidden="true">✓</span>Linux</li><li class="no"><span aria-hidden="true">✕</span>iPhone / iPad (不支持)</li><li class="no"><span aria-hidden="true">✕</span>安卓 (不支持)</li></ul></div>
<div class="device-row"><a class="device-tool" href="/zh-cn/wechat-bot/">公众号问答</a><p class="device-note">有微信就能用</p><ul class="device-chips"><li class="ok"><span aria-hidden="true">✓</span>Windows</li><li class="ok"><span aria-hidden="true">✓</span>Mac</li><li class="ok"><span aria-hidden="true">✓</span>Linux</li><li class="ok"><span aria-hidden="true">✓</span>iPhone / iPad</li><li class="ok"><span aria-hidden="true">✓</span>安卓</li></ul></div>
</div>

<p class="device-legend"><span class="ok">✓ 能用</span><span class="mid">◐ 要先在电脑或服务器上开<a href="/zh-cn/study-kit/remote/">远程模式</a></span><span class="no">✕ 不支持</span></p>

## 按你想做的事看

| 我想 | 用 | 安装 | 能在哪用 |
| --- | --- | --- | --- |
| 在 AI 软件（Claude、ChatGPT、Codex、Cursor 等）里问这周要交什么、Ed 上有什么新消息、某个知识点在哪页 | [Study Kit](/zh-cn/study-kit/) | 一条命令 | macOS、Windows、Linux |
| 查课程的考核、先修、开课学期，规划学位，算 WAM | [Monash Hub](/zh-cn/monash-hub/) | 不用装，是网站，可以加到主屏幕 | 任何浏览器，手机电脑都行 |
| 找没考试或者不用先修的选修课 | [Monash Hub 找选修课](/zh-cn/monash-hub/) | 不用装 | 任何浏览器 |
| 对照老师评语看自己交的作业哪里扣分 | [Study Kit](/zh-cn/study-kit/ask-claude/#成绩和消息) | 一条命令 | macOS、Windows、Linux |
| 快速过一遍 Ed 论坛 | [Ed Web](/zh-cn/ed-web/) | 不用装 | 电脑浏览器 |
| 把整门课的 Ed 课件打包下载 | 不想装东西用 [Ed Web](/zh-cn/ed-web/)；已经在用 Study Kit 就用 [`monash ed export`](/zh-cn/study-kit/cli/#把整门课的-ed-课件打包) | Ed Web 不用装；Study Kit 一条命令 | 电脑浏览器；macOS、Windows、Linux |
| 找老师发在 Gmail、Ed、Moodle 里的签到码 | [签到助手](/zh-cn/attendance/)，或者用 [Study Kit](/zh-cn/study-kit/mail-attendance/) 在 AI 里问 | Chrome 扩展，从应用商店添加；或者 Study Kit 可选的考勤部分 | 电脑上的 Chrome，或者你的 AI 软件 |
| 在 AI 软件里问学校邮箱 | [Study Kit](/zh-cn/study-kit/mail-attendance/)（可选） | 在 AI 里说“帮我接上学校邮箱” | macOS、Windows、Linux |
| 用中文提问，拿到官网链接 | [公众号问答](/zh-cn/wechat-bot/) | 不用装 | 微信 |

## 它们有什么不同

**Study Kit 和 Ed Web 都能看 Ed**：Study Kit 把 Moodle 和 Ed 同步一份到你电脑上，让你的 AI 软件去搜，可以用大白话追问

Ed Web 是浏览器里的一个页面，什么都不用装，每个帖子给一句按规则提取的概括

平时用 Claude 的选 Study Kit，只想更快地看 Ed 的选 Ed Web

两边都能把整门课的 Ed 课件打包成按 Ed 页面顺序编号分周的 zip，同样包含 PDF、网页链接和 Ed 正文页里由 `edusercontent.com` 托管的附件：Ed Web 在浏览器里现抓现打，Study Kit 用已经同步到你电脑上的文件，在 AI 里说一声就行

**Monash Hub 讲的是学校，不是你自己的课**：它回答“这门课怎么样”“我的学位要修什么”，来源是 Handbook 和官网

Study Kit 回答“我这周要做什么”，来源是你自己的 Moodle 和 Ed

**Study Kit 也能找签到码**，在 AI 软件里问就行，用的是和签到助手同一套解析逻辑

你平时用哪个就用哪个

**没有你的确认，什么都不会提交或发出**：签到助手要你逐节勾选上过的课、再勾选声明之后才提交

Study Kit 不会改 Moodle 和 Ed 上的任何东西；可选的邮箱和考勤操作会先给完整预览，你确认了这一项才执行

## 你的数据去哪儿

| 工具 | 用什么登录 | 存在哪 | 会访问谁 |
| --- | --- | --- | --- |
| Study Kit | Ed API令牌、Moodle会话cookie；接上的话还有Google授权令牌和考勤门户登录状态 | 默认存储在你自己的设备 | Moodle和Ed；可选Gmail、Monash Attendance；查询结果还会交给你使用的AI客户端 |
| Monash Hub | 不用登录，除非你要在社区发帖 | 规划和成绩只存在你的浏览器里 | monashhub.secureview.tech |
| Ed Web | 你的 Ed 令牌 | 只在那个标签页里，关掉就清除 | 直接访问 edstem.org |
| 签到助手 | Chrome 里已经登录的账号 | Chrome 本地的扩展存储 | Monash Attendance、Moodle、Ed、Gmail |
| 公众号问答 | 不用登录 | 答不上的问题会转给公众号作者 | 微信和 Monash Hub |

> 隐私提示：Study Kit不会把你的登录凭据交给AI，但你提问时返回的课程、邮件或考勤内容会被所选AI服务处理  
  远程MCP由使用者自行托管，具体权限取决于配对时的授权  
  详情见[隐私与安全](/zh-cn/study-kit/privacy/)
