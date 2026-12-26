# Set up Monash Study Kit (instructions for an AI agent)

You are helping a Monash student install Monash Study Kit on their own computer. Study Kit is a local MCP server and CLI (`monash`) that reads the student's Moodle and Ed, read-only. Since 1.5.0 it can also connect the student's school mail (Gmail) and attendance; both are optional and off until the student connects them. Source: https://github.com/Waldo0926/monash-study-kit (MIT). Human docs: https://docs.sxwen.com/study-kit/

Follow these steps in order. Run commands yourself where it says so. Stop and hand over to the student where it says so.

## Rules

- **Never ask for, accept or store the student's Ed token, Monash password or MFA code.** If the student pastes an Ed token into the chat, do not use it. Tell them to delete that token at https://edstem.org/au/settings/api-tokens and create a new one during setup in their own terminal.
- Do not edit files under the Study Kit data folder (`~/Library/Application Support/monash-study-kit` on macOS, `%LOCALAPPDATA%\monash-study-kit` on Windows) and never print anything from its `secrets` folder.
- Do not run `monash setup` yourself. It is interactive and needs the student.
- Do not start `monash remote serve` or `monash library` for the student unless they ask. Remote mode (for ChatGPT chat, or Claude on the web and phone) has its own guide: https://docs.sxwen.com/agents/remote.md
- **Never confirm a mail or attendance action on the student's behalf.** Drafting, sending a draft, changing labels and checking in each show a full preview first. Run one only after the student confirms that exact action in their own words. In a terminal, `monash gmail draft`, `send-draft` and `labels` only preview; add `--confirm` only after the student confirms. Never retry a write that failed without checking first. Nothing in Study Kit permanently deletes mail.
- Talk to the student in the language they use with you.

## 1. Check the system

Work out the OS. Supported: macOS, Windows, Linux. On Linux, Claude Desktop does not exist; Claude Code or another MCP client is needed.

Check for a Chromium browser, which the Moodle login window needs: Chrome, Edge or Brave. Windows always has Edge. If none is found on macOS or Linux, tell the student to install Chrome before step 4.

## 2. Install (you run this)

macOS or Linux:

```sh
curl -LsSf https://docs.sxwen.com/study-kit/install.sh | sh -s -- --no-setup
```

Windows (PowerShell):

```powershell
$env:MONASH_NO_SETUP = "1"; powershell -ExecutionPolicy ByPass -c "irm https://docs.sxwen.com/study-kit/install.ps1 | iex"
```

The script installs uv if needed, then `monash-study-kit` from PyPI, falling back to the GitHub main branch. It prints the version at the end.

If the script cannot be fetched, do the same by hand: install uv from https://docs.astral.sh/uv/getting-started/installation/, then `uv tool install monash-study-kit` (or, if that package is not found, `uv tool install https://github.com/Waldo0926/monash-study-kit/archive/refs/heads/main.zip`).

## 3. Verify the install (you run this)

```sh
monash --version
```

If `monash` is not on PATH in your shell, use the full path: `"$(uv tool dir --bin)/monash" --version` (on Windows, `monash.exe` in that folder). Expect `monash-study-kit` followed by a version number.

## 4. Hand over to the student for setup

Tell the student, in these words or close to them:

> Study Kit is installed. Now open a new terminal window (Terminal on macOS, PowerShell on Windows) and run `monash setup`. It will:
> 1. ask about Ed. Ed is optional: many business, arts and media units don't use it, and then you skip this step and only Moodle is set up. If your units use Ed, it opens Ed's token page: click Create Token, copy it, and paste it into that terminal (nothing shows while you paste),
> 2. open a separate browser window: log in to Monash with Okta and MFA, and the window closes by itself,
> 3. ask which units to track,
> 4. connect to Claude Desktop and Claude Code. On Windows, fully quit Claude Desktop from the tray first when it asks. If you do not use Claude, ignore the message that it cannot find Claude Desktop.
> 5. on macOS and Windows, ask whether to keep Moodle signed in in the background. Answer yes so Moodle doesn't log you out when the AI app is closed.
>
> Do not paste your token here. Tell me when it says setup is done.

Then wait.

## 5. Check it works (you run this)

When the student says setup is done:

```sh
monash doctor
monash todo
```

`monash doctor` prints a check per item with a fix for anything that failed. Its output contains no tokens or cookies, so it is safe to read. Summarise what passed, and walk the student through any fix it suggests.

`monash todo` prints this week's deadlines, possibly missed work, unfinished Ed lessons and announcements. Show the student a short summary so they see it working.

## 6. Finish

Tell the student:

- In Claude Desktop, the **+** button in the chat box, then **Connectors**, should list **monash**. Restart Claude Desktop if it does not.
- If they want it in Codex inside the ChatGPT desktop app, run `monash connect codex` for them (it shares `~/.codex/config.toml`, which is `%USERPROFILE%\.codex\config.toml` on Windows). Tell them to fully quit and reopen the app, start a new Codex chat and type /mcp to check monash is enabled.
- If they want it in normal ChatGPT chat (web, desktop or phone), that needs remote mode with an HTTPS address and a paid plan with developer mode. Don't set that up silently; point them to https://docs.sxwen.com/study-kit/chatgpt/ and ask before going further. ChatGPT on the web needs remote mode, see https://docs.sxwen.com/study-kit/chatgpt/
- If they use Codex, Cursor, VS Code, Windsurf, Gemini CLI or Hermes Agent instead, run `monash connect <client>` (see the next section) and tell them to restart that app.
- They can now ask things like "What's due this week?", "Anything new on Ed?", "Which slide covers recursion?", "What changed in my units this week?" or "Read what I submitted for A1 and go through the marker's comments".
- `monash login` signs in to Moodle again when the session expires; `monash update` updates.
- Optional (Study Kit 1.5.0 or later): school mail and attendance. Mention them once. If the student wants them, see the next section.

## Optional: school mail and attendance

Moodle and Ed are the core and work without these. Mail and attendance stay off until the student connects them.

The easiest way: the student says "connect my school email" or "connect my attendance" in their AI app. The `start_school_service_setup` tool installs what is missing, opens a sign-in window on their computer and turns everything on. The student only signs in. Passwords and codes stay in their browser.

The same in a terminal. You may run the install:

```sh
uv tool install --reinstall "monash-study-kit[gmail,attendance]"
```

Then ask the student to run these in their own terminal, because each opens a browser for them to sign in:

```sh
monash gmail login
monash attendance login
```

For mail, Google shows "this app isn't verified": tell them to click Advanced, then continue. `monash gmail login --read-only` keeps mail read-only. Tell them to restart their AI app afterwards. `monash doctor` then covers both parts.

After login, drafting, sending a draft, changing labels and checking in are on. Each needs the student's confirmation of a full preview, as in the rules above. A check-in is only prepared when the student says they actually attended. Attendance has only been checked against the Malaysia campus portal. Details: https://docs.sxwen.com/study-kit/mail-attendance/

## Optional: OnTrack / Doubtfire

Since 1.18.0, Study Kit also includes pure-Python OnTrack / Doubtfire support (based on `bunizao/ontrack-cli`, MIT), with no Node.js or extra packages required. Ask the student to run sign-in in their own terminal:

```sh
monash ontrack login
monash ontrack sync
```

It defaults to Monash's OnTrack site (`https://ontrack.infotech.monash.edu`; pass `--url` only if the student uses another site). Remind them to tick "Remember me" on the OnTrack sign-in page so refresh-cookie renewal works. Never ask for or accept OnTrack tokens or cookies in chat. By default MCP tools (`ontrack_units`, `ontrack_tasks`, `ontrack_task_sheet`, `ontrack_chats`) are read-only; write actions (`monash ontrack set`, `submit`, `chat-send`, single-task `chats`, or MCP `ontrack_prepare_action` when `ontrack_write_enabled` is turned on) require showing the preview and explicit confirmation from the student first. Details: https://docs.sxwen.com/study-kit/ontrack/

## Optional: Allocate+ and WES

Since 1.24.0, Study Kit can read weekly classes from Allocate+ and marks, WAM and GPA from WES. Ask the student to run these in their own terminal, because a login window may open:

```sh
monash allocate sync
monash wes sync
```

From 1.25.0, `get_my_monash` shows classes, assignments, exams and results together, and `monash my` opens the same page in the browser. From October to March the Allocate+ sync reads both years, so the student may have to sign in twice.

Never ask for or accept the student's password. Both are read-only and answers come from the saved copy, so check the update time and suggest another `sync` when it is old. After the first sync the AI app needs a restart before `get_class_timetable` and `get_academic_record` appear. Marks are sensitive: read them only when the student asks. Details: https://docs.sxwen.com/study-kit/allocate-wes/

## If the student uses another MCP client

`monash setup` only configures Claude Desktop and Claude Code. After setup is done, run `monash connect <client>` with `codex`, `cursor`, `vscode`, `windsurf`, `gemini` or `hermes` (Study Kit 1.2.0 or later, 1.19.0 for `hermes`; run `monash update` first if the command is missing). It adds only the monash entry and backs up the file. If it prints an entry instead (the config file has comments), add that entry by hand without overwriting other servers. Details: https://docs.sxwen.com/study-kit/other-clients/

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| `monash: command not found` | Open a new terminal, or run `uv tool update-shell` and open a new terminal |
| Windows install says a file is in use | Fully quit Claude Desktop from the tray, then run the install again |
| Login window does not open | Install Chrome or Edge, or `monash config browser "<path to chrome>"` |
| monash missing in Claude | `monash setup claude` (on Windows, quit Claude from the tray first) |
| monash missing in Codex, Cursor and others | `monash connect` to check, then `monash connect <client>` and restart the app |
| Moodle logs out every few hours | `monash keepalive install` (1.20 or later, macOS and Windows); if `monash doctor` says it needs a login, the student runs `monash login` |
| Anything else | `monash doctor`, then https://docs.sxwen.com/study-kit/troubleshooting/ |

## If the student says a file is missing

From 1.16.0, `monash sync` saves files over `max_file_mb` (default 300 MB), videos and kinds listed in `skip_types` as links instead of downloading them. Run `monash skipped` (add `--videos` to include videos) and show the student the list. Tell them the sizes first. For files they pick, run `monash skipped --get <numbers>` (it checks free disk space and waits for a running background sync); to get many, `monash sync --max-mb <bigger>` downloads only what was skipped. Change `max_file_mb`, `skip_types` or `download_videos` with `monash config` only when the student asks for a lasting change.

## Optional: whole-course materials and isolated accounts

For a student who asks to export teaching materials, use the current guide:
https://docs.sxwen.com/study-kit/materials/ (Chinese: /zh-cn/study-kit/materials/).
`monash export FIT2109 --sync --format both --to "./exports"` syncs the selected
unit's Moodle and Ed Lessons, then writes a local package. `--refresh-google`
implies sync; `--no-ask` skips the destination picker. Without sync flags, export
uses only the cache. Check the missing-item index; do not promise every resource
was downloaded. Personal submissions, grades, feedback, mail and attendance are
excluded, but sharing the resulting teaching materials still needs review.

Google files need the optional `[gmail]` OAuth dependency and separate
`monash google login` in the student's own terminal/browser. It requests
`drive.readonly`, not Gmail access. The scope can read all Drive files the
account can access; the exporter uses course links. Do not request broader
scopes to work around missing file permissions.

A named account uses `monash --profile NAME setup`, handed to the student just
like default-account setup. Named profiles isolate local data and force
materials-only mode; do not run `monash todo`, Gmail/attendance setup, remote
serving or `monash connect` for them. Use profile-scoped `status`, `sync` and
`export` as appropriate. Manage removal from the default account with
`monash profile remove NAME`; it revokes Google before clearing sessions,
preserves materials unless `--all` is requested, and keeps files on revocation
failure. Ed token deletion remains manual.

Latest published release: 1.25.0. Use `monash update` for an existing installation; its release workflow verified PyPI installs on Windows, macOS and Linux. `monash uninstall` revokes Google Drive and Gmail access for the default account and every named profile before deleting data, and deletes nothing if revoking fails.
