---
title: Command reference
description: Every monash command, output formats and exit codes.
---

| Command | What it does |
| --- | --- |
| `monash setup` | First-time setup. `monash setup claude` only reconnects Claude |
| `monash status` | Login status and last sync time, including mail and attendance once connected |
| `monash help` | Everything it can do, each with an example question and the matching command |
| `monash doctor` | Health check that tells you how to fix each problem |
| `monash doctor --deep` | Also cross-checks results against a second source on Moodle and Ed |
| `monash todo` | This week: deadlines, possibly missed work, unfinished Ed lessons, announcements, unread replies |
| `monash semester [--days 7] [--ics [path]]` | 1.6.0 and later: deadlines, Ed lessons and replies and the local attendance cache on one page; `--ics` exports the deadlines as a private calendar file (a one-off snapshot, not a live feed) |
| `monash due [FIT2102]` | Deadlines |
| `monash changes [--days 7] [--since TIME]` | What changed in your units: new or edited files, assignment instructions, deadline times and staff replies, with links. The first sync only records a starting point |
| `monash grep "monad" [FIT2102]` | Full-text search with page numbers or timestamps |
| `monash pack FIT2102 "fmap" [--budget 2000] [--assignment <cmid>]` | 1.22.0 and later: build a token-budgeted XML context pack combining assignment metadata, Ed staff/endorsed replies and matching material chunks (`get_unit_context_pack` in MCP) |
| `monash export FIT2109 [--sync] [--refresh-google] [--format pdf\|both\|md] [--to folder] [--no-ask] [--dir] [--open] [--json]` | Whole-course package; [options and prerequisites](/study-kit/materials/) |
| `monash google login [--client JSON]` / `status` / `logout` | Separate read-only Drive authorization, status and revocation for course files |
| `monash --profile NAME setup` / `sync` / `export FIT2109` | Select an isolated materials-only account |
| `monash profile list` / `remove NAME [--all] [--yes]` | Manage profiles from the default account; `--all` also deletes materials/databases |
| `monash move "D:\MonashStudyKit"` | Move the default home including files, databases, credentials and settings; named profiles cannot move independently |
| `monash sync [FIT2109] [--refresh-google]` | Sync now. `--dry-run` lists what Moodle would download. `--retry-failed` retries only what failed last time. `--videos` / `--no-videos`, `--max-mb N` and `--skip-types a,b` change [what gets downloaded](/study-kit/cli/#choose-what-gets-downloaded) for this sync only (1.16.0 and later) |
| `monash skipped [FIT2109] [--get 3 7\|all] [--videos]` | 1.16.0 and later: files left out by the size limit, the kinds you skip or the video setting; `--get` downloads the ones you pick ([details](/study-kit/cli/#see-what-was-skipped-and-get-it)) |
| `monash login` / `monash login ed` | Log in to Moodle / replace the Ed token |
| `monash courses` | Pick tracked units again |
| `monash open [ed]` | Open the course-files folder; `ed`: the Ed Lessons materials, sorted by unit, week and lesson (1.7.0 and later) |
| `monash library [--open] [--port 8766]` | Browse and download synced files in your browser ([details](/study-kit/cli/#browse-your-course-files)) |
| `monash moodle grades [FIT2102]` | Grades and feedback |
| `monash moodle submission <id>` | What you (or your group) submitted for one assignment and the full marking feedback. Use the activity ID from the assignment list |
| `monash moodle assignments --missing` | Possibly missed assignments |
| `monash moodle news` / `find` / `get` / `messages` / `calendar` | Announcements / find an activity / download one file / messages / calendar subscription link |
| `monash moodle ls FIT2109 5` | Files already synced for a unit or week |
| `monash ed new` / `following` / `search` / `show FIT2102#42` | Ed updates / replies to my posts / search / read a post |
| `monash ed lessons FIT2109` / `quiz FIT2109` | Ed lesson progress / quiz questions for revision |
| `monash ed read FIT2109 "W3 Pre-Class"` | A whole lesson as Markdown with its quiz questions |
| `monash ed export FIT2109 [--module "Week 3"] [--to <folder>] [--open]` | 1.7.0 and later: a unit's Ed materials as one zip sorted by week, saved to Downloads ([details](/study-kit/cli/#download-a-units-ed-materials-as-one-zip)) |
| `monash media` | Transcribe lecture recordings (needs the [media extra](/study-kit/recordings/)) |
| `monash config [key] [value]` | View or change settings. [Restart your AI app](/study-kit/troubleshooting/#fully-quit-and-reopen-your-ai-app) afterwards |
| `monash connect [app]` | Connect to Codex, Cursor, VS Code, Windsurf or Gemini CLI ([Other AI apps](/study-kit/other-clients/)) |
| `monash remote serve` / `pair` / `clients` / `revoke` | Optional: host your own remote MCP server ([Remote mode](/study-kit/remote/)) |
| `monash gmail login` / `sync` / `todo` / `search` / `thread` | Optional school mail: connect / sync with progress / unread inbox mail / offline search / read a thread ([details](/study-kit/mail-attendance/)) |
| `monash gmail draft` / `send-draft` / `labels` | Preview a mailbox action; add `--confirm` to run it |
| `monash attendance login` / `status` / `sync` / `overview` / `codes` / `probe` | Optional attendance: connect / status and login lifetime / read the portal / saved classes / find codes / compare both ways of reading |
| `monash attendance renew` / `maintain` | Try to bring back an expired attendance login using the browser profile already on your computer. It stops and tells you when a password or MFA is needed |
| `monash ontrack login [--url URL]` / `status` / `renew` / `logout` / `doctor` | Optional OnTrack / Doubtfire: sign in (defaults to `https://ontrack.infotech.monash.edu`, browser profile or `--paste`) / status / renew / clear session / diagnose ([details](/study-kit/ontrack/)) |
| `monash ontrack sync [--sheets]` / `courses` / `tasks` / `task` / `read` / `get` / `chats` | Sync local cache (included in `todo` and `semester`) / units / tasks / task sheet PDF as Markdown / downloads / unread tutor comment counts |
| `monash ontrack set` / `submit` / `chat-send` | Preview an OnTrack write action; add `--confirm` (or `--yes`) to run it, or `--dry-run` to inspect first |
| `monash allocate sync` / `show [UNIT] [--days N]` / `forget` | Optional Allocate+ (1.24 or later): read units and classes once / show the saved copy / delete it |
| `monash wes sync` / `show` / `forget` | Optional WES (1.24 or later): read marks, WAM and GPA once / show the saved copy / delete it |
| `monash my [--no-open] [--json]` | Optional (1.25 or later): open your study page in the browser, with classes, assignments, exams and results together |
| `monash keepalive install` / `status` / `uninstall` | Keep Moodle signed in in the background while the AI app is closed (macOS, Windows; 1.20 or later) |
| `monash update` | Update to the latest version, keeping the optional parts you installed |
| `monash uninstall` | Remove it from Claude and other AI apps, and optionally delete all data |

Every command has `--help`.

## Output

For query/export commands whose `--help` lists these options, `--json` requests JSON and `--text` forces text; those commands choose JSON automatically when piped. These flags are not universal: for example, Google service commands already print JSON, while setup/configuration commands have their own output.

## Exit codes

| Code | Meaning |
| --- | --- |
| 0 | Success |
| 1 | Invalid values or command-specific failure (including export failures) |
| 2 | Login required; argparse also uses 2 for invalid command syntax. Read stderr to distinguish them |
| 3 | Cannot reach Moodle or Ed, or the server returned an error |
| 4 | Unit or post not found |
| 130 | Interrupted with Ctrl-C |
