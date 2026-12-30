---
title: Privacy and security
description: Where Study Kit keeps your data, which credentials it stores, what your AI app can see, and how to remove everything.
---

## How data flows

```mermaid
flowchart LR
  S["Moodle, Ed, OnTrack<br/>Gmail, Allocate+, WES"] -->|"Read-only sync<br/>(owner-only tokens)"| L["Your computer<br/>files · data · secrets"]
  L -->|"Tool answers only<br/>(never tokens or cookies)"| A["Your AI app<br/>Claude, ChatGPT, etc."]
```

## Where data lives

| System | Folder |
| --- | --- |
| macOS | `~/Library/Application Support/monash-study-kit` |
| Windows | `%LOCALAPPDATA%\monash-study-kit` |

Inside are your course files (`files`), the database (`data`), login credentials (`secrets`, readable only by your own user account) and the login window's profile (`browser-profile`). `monash open` opens the course-files folder.

## Credentials it stores

- the Moodle session cookie
- the Ed API token
- the Moodle calendar subscription link

They stay on your computer and are only sent to Moodle or Ed. **Never send the `secrets` folder to anyone.**

If you use the optional [remote mode](/study-kit/remote/), `secrets/remote-mcp.db` also holds the apps you paired. Only hashes of their tokens are stored, never the tokens themselves.

## School mail and attendance

Only if you [connect them](/study-kit/mail-attendance/). Then `secrets` also holds the Google sign-in token and the attendance portal's login state, and `data` holds a copy of your mail and attendance records. Passwords are never stored.

The package includes a Google app so you can sign in without a Google Cloud project of your own. It only tells Google which app is asking; you can also point `monash gmail login --client /path/to/own-client.json` at your own OAuth desktop client if preferred. Your mail goes from Google straight to your computer and never passes through the maintainer. Revoke access any time at [myaccount.google.com/permissions](https://myaccount.google.com/permissions). The full [privacy policy](https://github.com/Waldo0926/monash-study-kit/blob/main/PRIVACY.md) covers the Google user data rules.

Drafting, sending a draft, changing labels and checking in run only after you confirm each action. Nothing permanently deletes mail. To give Google read access only, connect with `monash gmail login --read-only`.

## OnTrack / Doubtfire

Only if you [sign in](/study-kit/ontrack/). Access tokens and refresh cookies stay in `secrets/ontrack-session.json` (owner-only), and synced snapshots and cached task sheets stay locally under `data/ontrack/`. Requests never follow HTTP redirects with credentials. By default MCP tools are read-only; enabling `ontrack_write_enabled` adds preview-and-confirm actions (`chat_read`, `chat_send`, `task_state`) and never submits files through MCP.

## Allocate+ and WES

Only if you [read them](/study-kit/allocate-wes/). Your classes and marks are saved in `data/campus/`, readable only by your own user account. No password or login cookie is saved for either system, and remote mode apps cannot read them. When you ask your AI app about your marks, that answer goes to its provider like any other question.

## What the AI sees

Only what a tool returns when you ask something: a list of deadlines, the text of a post, the text of a course file. Tokens and cookies are never sent to the AI. Do not paste your Ed token into a chat either; enter it in the terminal only.

From version 1.22.0, untrusted third-party bodies returned from Moodle forums and messages, Ed posts and replies, and Gmail threads are wrapped in `<untrusted_content>` XML data boundaries (with closing-tag escaping) so text written by other people is marked as reference data rather than instructions.

With [remote mode](/study-kit/remote/), a paired app gets mail or attendance results only if you ticked them when pairing it.

## The course library page

`monash library` only listens on `127.0.0.1`, so other devices cannot reach it. From version 1.23.0 it prints a one-time 5-minute bootstrap link (`/auth?token=...`) that exchanges for an `HttpOnly; SameSite=Strict` session cookie. It only serves files that `monash sync` registered, refuses paths outside the course-file folders and never serves the `secrets` folder or the login profile. Do not share that link or forward the port to the internet. Its **Download all Ed files** button works the same way: it only packs Ed files already registered on this computer, and the zip is built locally.

`monash ed export`, and the same request from your AI app, only writes one zip to your Downloads folder (or wherever `--to` points). It does not go online and changes nothing on Moodle or Ed. Remote mode does not offer this tool, so a zip is never written on a server.

## What it does to Moodle and Ed

It only reads. Requests are spaced out, so it does not hammer university systems like a crawler.

## Update checks

Once a day at most it asks PyPI whether a new version exists and reads one public file on GitHub (`notice.json`) for the note about it, with no personal information. If the background keepalive is on, it runs this check too. Turn it off with `monash config update_check false`.

## Remove everything

```bash
monash uninstall
uv tool uninstall monash-study-kit
```

`monash uninstall` removes it from Claude and the other AI apps and asks whether to delete all data. Before it deletes anything it revokes the Google Drive and Gmail access of the default account and of every named profile, so the grants do not stay active on Google's side. If revoking fails, nothing is deleted. Last, delete the token on Ed's [API token page](https://edstem.org/au/settings/api-tokens).

## How it is checked

The project's [security notes](https://github.com/Waldo0926/monash-study-kit/blob/main/docs/security.md) describe what is protected and how it is tested. To report a problem privately, see [SECURITY.md](https://github.com/Waldo0926/monash-study-kit/blob/main/SECURITY.md).

## Google course files and isolated accounts

Ordinary `monash gmail login` defaults to `gmail.modify`; add `--read-only` for `gmail.readonly`. Course files use `monash google login` with only `drive.readonly`, saved in `secrets/google-drive-token.json` separately from Gmail. This scope can read all files accessible to the account; the exporter uses course-linked files. It cannot edit Drive or access Gmail. An API restriction may trigger fallback to the dedicated browser session; those cookies stay in memory.

`monash google logout` revokes first and keeps the token for retry on failure. Named profiles isolate credentials, databases, materials and browser sessions under `profiles/NAME`, force materials-only mode, skip Gmail, attendance and Ed discussions, and cannot configure remote serving or `monash connect`. Course packages exclude submissions, grades, feedback, mail, messages and attendance, but are ordinary local files: review before sharing. [Details](/study-kit/materials/).
