---
title: 更新和卸载
description: 一条命令更新到最新版，或者彻底删除
---

## 更新

```bash
monash update
```

更新后[重启你用的 AI 软件](/zh-cn/study-kit/troubleshooting/#完全退出再重开-ai-软件)

Windows 上它会告诉你先退出 Claude、再运行哪条命令，因为正在运行的程序没法被覆盖

用 Codex、Cursor 等的话，更新前先把它们关掉

有新版本时会提醒你，还会附上这次更新了什么（1.21 起）：

- 待办面板顶部有一条横幅，可以一键复制 `monash update`
- AI 每天会提一次
- 终端里运行命令后多一行提示
- 打开了[后台续期](/zh-cn/study-kit/ask-claude/#ai-软件关着时也保持-moodle-登录)的话，每个新版本还会弹一次系统通知（Mac 上显示是“脚本编辑器”发的）

![待办面板顶部的更新横幅：写着有新版本 1.21.0、这次更新了什么、在终端运行 monash update，旁边有复制和“怎么更新？”按钮（编的课程数据）](../../../../assets/study-kit/panel-update-zh.png)

![AI 回答完这周要做什么，最后补了一句有新版本 1.21.0、更新了什么、怎么更新（编的课程数据）](../../../../assets/study-kit/ask-update-zh.png)

每天最多查一次 PyPI 和 GitHub 上的一个公开文件，不带任何个人信息

不想要的话：`monash config update_check false`

`monash update` 会保留你装过的可选部分（学校邮箱、考勤、录播字幕）

从 1.6 或更早升到 1.7.0 后，第一次同步会把已经下载的 Ed 课件从数字编号的文件夹挪到按 课号/周/lesson 分的文件夹，不会重新下载

如果自己用 `uv tool install` 重新安装，记得加 `--refresh`，让 uv 重新查一次 PyPI，不然它可能用缓存里旧的版本列表

方括号里写你装过的可选部分（`gmail`、`attendance`、`media`），没装就去掉：

```bash
uv tool install --reinstall --refresh "monash-study-kit[gmail,attendance]"
```

每个版本改了什么见[更新日志](https://github.com/Waldo0926/monash-study-kit/blob/main/CHANGELOG.md)

## 卸载

```bash
monash uninstall
uv tool uninstall monash-study-kit
```

`monash uninstall` 会把它从 Claude 和其他 AI 软件里移除，并问你要不要删掉所有数据

删除之前，它会先撤销默认账号和所有命名账号的 Google Drive、Gmail 授权，不会让授权继续留在 Google 那边

撤销失败时什么都不会删

最后到 Ed 的 [API 令牌页面](https://edstem.org/au/settings/api-tokens)删掉令牌

## 升级到 1.11.1 后

1.8 增加整课包与数据目录移动；1.9 补齐 Moodle 正文、图片、Google 文件与遗漏索引；1.10 增加隔离 profile 和 materials-only，并修正 Ed 无扩展名图片；1.11 默认导出 PDF；1.11.1 修复登录窗口关闭、Windows 临时目录清理，增加进度、目录选择和 `--refresh-google`

更新后运行 `monash export --help`，再按[整课导出指南](/zh-cn/study-kit/materials/)同步课程

Google 文件需独立授权；原有 Gmail 登录不等于 Drive 授权

## 1.11.2 已发布

[1.11.2 Release](https://github.com/Waldo0926/monash-study-kit/releases/tag/v1.11.2) 已在 PyPI 和 GitHub 正式发布

运行 `monash update`，然后[重启使用 Study Kit 的 AI 软件](/zh-cn/study-kit/troubleshooting/#完全退出再重开-ai-软件)

Windows PDF 浏览器冷启动失败时，会清理失败进程并用新的临时 profile 重试一次，也会容忍端口文件尚未写完和短暂连接失败

Gmail/Drive 权限和资料隔离说明同步修正

发布工作流已通过三平台测试、打包和从 PyPI 安装验证

## 1.26.0 已发布

[1.26.0 Release](https://github.com/Waldo0926/monash-study-kit/releases/tag/v1.26.0) 让[我的 Monash](/zh-cn/study-kit/allocate-wes/#放在一页里看) 写明还差哪个系统没登录、哪门课没读到，外观可以选浅色、深色或自动，还加了课室课表的入口

运行 `monash update`，然后[重启使用 Study Kit 的 AI 软件](/zh-cn/study-kit/troubleshooting/#完全退出再重开-ai-软件)

## 1.25.0 已发布

[1.25.0 Release](https://github.com/Waldo0926/monash-study-kit/releases/tag/v1.25.0) 把课表、作业、考试、成绩和 CGPA 放在[一页里](/zh-cn/study-kit/allocate-wes/#放在一页里看)，AI 软件里是面板，也可以运行 `monash my` 在浏览器里打开

同时修复了跨年时少课的问题，2026 和 2027 年的课在两个不同的 Allocate+ 网站上，现在两边都读

运行 `monash update`，用 Allocate+ 的再运行 `monash allocate sync`，然后[重启使用 Study Kit 的 AI 软件](/zh-cn/study-kit/troubleshooting/#完全退出再重开-ai-软件)

## 1.24.0 已发布

[1.24.0 Release](https://github.com/Waldo0926/monash-study-kit/releases/tag/v1.24.0) 新增可选的 Allocate+ 和 WES，都只读：`monash allocate` 看选课和每周的课，`monash wes` 看成绩、WAM 和 GPA，见[Allocate+ 和 WES](/zh-cn/study-kit/allocate-wes/)

运行 `monash update`，然后[重启使用 Study Kit 的 AI 软件](/zh-cn/study-kit/troubleshooting/#完全退出再重开-ai-软件)

## 1.21.0 已发布

[1.21.0 Release](https://github.com/Waldo0926/monash-study-kit/releases/tag/v1.21.0) 同时带上了 1.20.0 的改动（1.20.0 合并了但没单独发布）

- **后台续期（1.20）**：`monash keepalive install` 让 AI 软件关着时 Moodle 也不掉线，见[AI 软件关着时也保持 Moodle 登录](/zh-cn/study-kit/ask-claude/#ai-软件关着时也保持-moodle-登录)；`monash setup` 会问要不要打开，`monash uninstall` 会一起删掉，`monash doctor` 显示上次运行的结果
- **更新说明（1.21）**：新版本会附上更新了什么，在待办面板、AI、终端和系统通知里都能看到

运行 `monash update`，然后[重启使用 Study Kit 的 AI 软件](/zh-cn/study-kit/troubleshooting/#完全退出再重开-ai-软件)，再运行 `monash keepalive install`（或者重新跑一次 `monash setup`）打开后台续期

## 1.19.1 已发布

[1.19.1 Release](https://github.com/Waldo0926/monash-study-kit/releases/tag/v1.19.1) 修复 Windows 下配置文件带 UTF-8 BOM 时 `monash setup`、`monash connect` 和 `monash uninstall` 报 JSON 错误的问题

Claude Desktop 配置损坏或 `mcpServers` 为 `null` 时不再中断，会保留原文件并打印手动配置片段；`monash connect hermes` 严格匹配 `mcp_servers:` 键名；Ed 尚未完成首次完整同步时待办和学期命令会明确提示；MCP 服务端收到未知协议版本时返回自身支持的版本

运行 `monash update`，然后[重启使用 Study Kit 的 AI 软件](/zh-cn/study-kit/troubleshooting/#完全退出再重开-ai-软件)

## 1.19.0 已发布

[1.19.0 Release](https://github.com/Waldo0926/monash-study-kit/releases/tag/v1.19.0) 新增 `monash connect hermes`，可将 Study Kit 自动写入 `~/.hermes/config.yaml`（或 `$HERMES_HOME/config.yaml`）的 `mcp_servers` 下，修改前先做备份，同样支持 `--print` 和 `--remove`

## 1.18.0 与 1.18.1 已发布

[1.18.0 Release](https://github.com/Waldo0926/monash-study-kit/releases/tag/v1.18.0) 新增可选的纯 Python OnTrack / Doubtfire 支持（`monash ontrack`），涵盖课程列表、任务进度与截止日期、任务说明 PDF 转 Markdown（`monash ontrack read`）、资料下载、未读助教评论数、本地快照同步（`monash ontrack sync`）、需二次确认的写操作以及可选 MCP 工具；[1.18.1 Release](https://github.com/Waldo0926/monash-study-kit/releases/tag/v1.18.1) 将 `ontrack_url` 默认指向 `https://ontrack.infotech.monash.edu`，`monash ontrack login` 无需手动传 `--url`

## 1.17.0 已发布

[1.17.0 Release](https://github.com/Waldo0926/monash-study-kit/releases/tag/v1.17.0) 为待办、课程进度和测验面板加入中英双语切换：AI 客户端设为中文时显示中文，设为其他语言时显示英文，面板按钮发送的提示词语言同步跟随

## 1.16.1 已发布

[1.16.1 Release](https://github.com/Waldo0926/monash-study-kit/releases/tag/v1.16.1) 让 `monash setup` 先询问你的课程是否使用 Ed，并支持 `monash setup --no-ed` 只配置 Moodle

## 1.16.0 已发布

[1.16.0 Release](https://github.com/Waldo0926/monash-study-kit/releases/tag/v1.16.0) 可以选择 `monash sync` 下载哪些文件：大小上限（默认 300 MB）、整类不下，`--videos`、`--max-mb`、`--skip-types` 只改这一次，详见[选择下载哪些文件](/zh-cn/study-kit/cli/#选择下载哪些文件)

`monash skipped` 列出没下载的文件，`--get` 补下挑中的，在 AI 软件里也能让它帮你补下

还修了两个问题：AI 软件在后台同步时单独同步一门课，可能删掉下到一半的文件；Windows 上 `CON.pdf` 这类文件名存不了

运行 `monash update`，然后[重启使用 Study Kit 的 AI 软件](/zh-cn/study-kit/troubleshooting/#完全退出再重开-ai-软件)

## 1.15.0 已发布

[1.15.0 Release](https://github.com/Waldo0926/monash-study-kit/releases/tag/v1.15.0) 是 1.11.2 之后第一次发到 PyPI 的版本，所以也带上了 1.12.0 到 1.14.0 的改动（这几个版本合并了但没发布），详见[更新日志](https://github.com/Waldo0926/monash-study-kit/blob/main/CHANGELOG.md)

运行 `monash update`，然后[重启使用 Study Kit 的 AI 软件](/zh-cn/study-kit/troubleshooting/#完全退出再重开-ai-软件)

主要改动在 `monash uninstall`：删除数据文件夹之前，它会先撤销你的 Google Drive 和 Gmail 授权

以前它只删本地的令牌文件，授权在 Google 那边仍然有效

README 现在先讲要求、安装和日常使用，FAQ 增加了 `monash: command not found`、第一次同步很慢、换学期后出现新课程、Ed 令牌无效和怎么全部删除
