---
title: Update and uninstall
description: Keep Study Kit current with one command, or remove it completely.
---

## Update

```bash
monash update
```

[Restart your AI app](/study-kit/troubleshooting/#fully-quit-and-reopen-your-ai-app) afterwards. On Windows it tells you to quit Claude first and which command to run, because a running program cannot be overwritten. If you use Codex, Cursor or another app, close it before updating.

When a new version is out you will hear about it, with a short note on what changed (1.21 and later):

- a banner at the top of the to-do panel, with a button to copy `monash update`
- your AI mentions it once a day
- an extra line after terminal commands
- a system notification once per version, if the [background keepalive](/study-kit/ask-claude/#keep-moodle-signed-in-when-the-ai-app-is-closed) is on (on a Mac it comes from Script Editor)

![The update banner at the top of the to-do panel: new version 1.21.0, what changed, run monash update, with Copy and How do I update? buttons (made-up course data)](../../../assets/study-kit/panel-update-en.png)

![After listing this week's work, the AI adds one line saying version 1.21.0 is out, what changed and how to update (made-up course data)](../../../assets/study-kit/ask-update-en.png)

It checks PyPI and one public file on GitHub at most once a day and sends no personal information. Turn it off with `monash config update_check false`.

`monash update` keeps the optional parts you installed (school mail, attendance, recordings).

The first sync after moving from 1.6 or earlier to 1.7.0 moves the Ed files you already have from numbered folders into folders named by unit, week and lesson. Nothing is downloaded again.

If you ever reinstall by hand with `uv tool install`, add `--refresh` so uv checks PyPI again instead of using an old list of versions. In the brackets, list the optional parts you installed (`gmail`, `attendance`, `media`), or drop them if you installed none:

```bash
uv tool install --reinstall --refresh "monash-study-kit[gmail,attendance]"
```

What changed in each version is in the [changelog](https://github.com/Waldo0926/monash-study-kit/blob/main/CHANGELOG.md).

## Uninstall

```bash
monash uninstall
uv tool uninstall monash-study-kit
```

`monash uninstall` removes it from Claude and the other AI apps and asks whether to delete all data. Before it deletes anything it revokes the Google Drive and Gmail access of the default account and of every named profile, so the grants do not stay active on Google's side. If revoking fails, nothing is deleted. Then delete the token on Ed's [API token page](https://edstem.org/au/settings/api-tokens).

## After upgrading to 1.11.1

What changed in export:

- 1.8: whole-course packages, and moving the data folder
- 1.9: Moodle page text, images, Google files, and a list of anything missing
- 1.10: separate profiles and a materials-only mode, then a fix for Ed images without a file extension
- 1.11: PDF became the default
- 1.11.1: fixes for closed login windows and leftover temporary profiles on Windows, plus progress, a folder picker and `--refresh-google`

Run `monash export --help`, then follow [whole-course export](/study-kit/materials/). Google files need separate authorization: an existing Gmail login does not grant Drive access.

## 1.11.2 is released

[Release 1.11.2](https://github.com/Waldo0926/monash-study-kit/releases/tag/v1.11.2) is published on PyPI and GitHub. Run `monash update`, then [restart the AI app using Study Kit](/study-kit/troubleshooting/#fully-quit-and-reopen-your-ai-app). On Windows, a failed PDF browser cold start is reaped and retried once with a fresh temporary profile; partially written port files and transient connections are retried too. The release also corrects Gmail/Drive permission and materials-isolation documentation. The release workflow passed cross-platform tests, packaging and installation from PyPI on all three platforms.

## 1.26.0 is released

[Release 1.26.0](https://github.com/Waldo0926/monash-study-kit/releases/tag/v1.26.0) makes [the study page](/study-kit/allocate-wes/#see-everything-on-one-page) say which school system still needs a sign-in and which unit could not be read. It also adds a light, dark or automatic look and links to the room timetables. Run `monash update`, then [restart the AI app using Study Kit](/study-kit/troubleshooting/#fully-quit-and-reopen-your-ai-app).

## 1.25.0 is released

[Release 1.25.0](https://github.com/Waldo0926/monash-study-kit/releases/tag/v1.25.0) puts classes, assignments, exams, results and CGPA on [one page](/study-kit/allocate-wes/#see-everything-on-one-page), as a panel in the AI app or with `monash my` in the browser. It also fixes classes missing around New Year, because 2026 and 2027 are on two different Allocate+ sites. Run `monash update`, then `monash allocate sync` if you use Allocate+, and [restart the AI app using Study Kit](/study-kit/troubleshooting/#fully-quit-and-reopen-your-ai-app).

## 1.24.0 is released

[Release 1.24.0](https://github.com/Waldo0926/monash-study-kit/releases/tag/v1.24.0) adds optional read-only support for Allocate+ and WES: `monash allocate` for units and weekly classes, `monash wes` for marks, WAM and GPA. See [Allocate+ and WES](/study-kit/allocate-wes/). Run `monash update`, then [restart the AI app using Study Kit](/study-kit/troubleshooting/#fully-quit-and-reopen-your-ai-app).

## 1.21.0 is released

[Release 1.21.0](https://github.com/Waldo0926/monash-study-kit/releases/tag/v1.21.0) also carries 1.20.0, which was merged but not published on its own.

- **Background keepalive (1.20)**: `monash keepalive install` keeps Moodle signed in while your AI app is closed. See [Keep Moodle signed in](/study-kit/ask-claude/#keep-moodle-signed-in-when-the-ai-app-is-closed). `monash setup` offers it, `monash uninstall` removes it and `monash doctor` shows its last run.
- **Update notes (1.21)**: new versions come with a short note on what changed, shown in the to-do panel, by your AI, in the terminal and as a system notification.

Run `monash update`, then [restart the AI app using Study Kit](/study-kit/troubleshooting/#fully-quit-and-reopen-your-ai-app). Then run `monash keepalive install`, or `monash setup` again, to turn on the keepalive.

## 1.19.1 is released

[Release 1.19.1](https://github.com/Waldo0926/monash-study-kit/releases/tag/v1.19.1) fixes Windows config files saved with a UTF-8 BOM in `monash setup`, `monash connect` and `monash uninstall`. Invalid Claude Desktop JSON and `mcpServers: null` no longer abort setup, `monash connect hermes` matches `mcp_servers:` strictly instead of prefix-similar keys, to-do/semester commands warn when Ed has not finished a full sync, and the MCP server replies to unknown protocol versions with its own version. Run `monash update`, then [restart the AI app using Study Kit](/study-kit/troubleshooting/#fully-quit-and-reopen-your-ai-app).

## 1.19.0 is released

[Release 1.19.0](https://github.com/Waldo0926/monash-study-kit/releases/tag/v1.19.0) adds `monash connect hermes` to register Study Kit under `mcp_servers` in `~/.hermes/config.yaml` (or `$HERMES_HOME/config.yaml`), saving a backup first and supporting `--print` and `--remove`.

## 1.18.0 and 1.18.1 are released

[Release 1.18.0](https://github.com/Waldo0926/monash-study-kit/releases/tag/v1.18.0) adds optional pure-Python OnTrack / Doubtfire support (`monash ontrack`) for units, task progress/deadlines/grades, task sheet PDF-to-Markdown (`monash ontrack read`), resource downloads, tutor chat counts, local snapshot sync (`monash ontrack sync`), confirmation-gated write actions, and optional MCP tools (`ontrack_units`, `ontrack_tasks`, `ontrack_task_sheet`, `ontrack_chats`, and opt-in `ontrack_prepare_action`). [Release 1.18.1](https://github.com/Waldo0926/monash-study-kit/releases/tag/v1.18.1) defaults `ontrack_url` to `https://ontrack.infotech.monash.edu` so `monash ontrack login` works without passing `--url`.

## 1.17.0 is released

[Release 1.17.0](https://github.com/Waldo0926/monash-study-kit/releases/tag/v1.17.0) makes the to-do, lesson progress and quiz panels bilingual: they display English when your AI app is set to a non-Chinese language, and Chinese when it is set to Chinese, with button prompts following the same language.

## 1.16.1 is released

[Release 1.16.1](https://github.com/Waldo0926/monash-study-kit/releases/tag/v1.16.1) asks during `monash setup` whether your units use Ed before opening Ed's token page, and adds `monash setup --no-ed` for Moodle-only setups.

## 1.16.0 is released

[Release 1.16.0](https://github.com/Waldo0926/monash-study-kit/releases/tag/v1.16.0) lets you choose what `monash sync` downloads: a size limit (300 MB by default), kinds of files to leave out, and per-sync `--videos`, `--max-mb` and `--skip-types`. `monash skipped` lists what was left out and `--get` downloads the files you pick; your AI app can do the same. See [Choose what gets downloaded](/study-kit/cli/#choose-what-gets-downloaded). It also fixes two bugs: syncing one unit while the AI app was syncing could delete partial downloads, and files named like `CON.pdf` failed on Windows. Run `monash update`, then [restart the AI app using Study Kit](/study-kit/troubleshooting/#fully-quit-and-reopen-your-ai-app).

## 1.15.0 is released

[Release 1.15.0](https://github.com/Waldo0926/monash-study-kit/releases/tag/v1.15.0) is the first release on PyPI since 1.11.2. It also carries what 1.12.0 to 1.14.0 added, which was merged but never published; the [changelog](https://github.com/Waldo0926/monash-study-kit/blob/main/CHANGELOG.md) lists it. Run `monash update`, then [restart the AI app using Study Kit](/study-kit/troubleshooting/#fully-quit-and-reopen-your-ai-app).

The main change is in `monash uninstall`, which now revokes your Google Drive and Gmail access before it deletes the data folder. It used to delete only the local token files, which left the access active at Google. The README now starts with requirements, installation and everyday use, and the FAQ covers `monash: command not found`, a slow first sync, new units after a semester change, an invalid Ed token and removing everything.
