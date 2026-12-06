---
title: Troubleshooting
description: Fixes for the common problems. Start with monash doctor.
---

## Start here: `monash doctor`

```bash
monash doctor
```

It checks each part and prints how to fix anything that fails. If you need help, send the whole output; it contains no tokens or cookies and does not show your mail address. You can also tell your AI "monash isn't working" and it runs the same checks.

`monash doctor --deep` also fetches from Moodle and Ed and compares the results against a second source (due dates against the calendar feed, synced files against Moodle, and so on). It prints only counts, unit codes, dates and activity ids.


## Open a terminal

When the docs say "run this in a terminal", open this window, paste the command and press Enter.

- **macOS**: press Command and Space, type Terminal, press Enter.
- **Windows**: open the Start menu, type PowerShell and open **Windows PowerShell**. Terminal on Windows 11 works too.
- **Linux**: usually Ctrl + Alt + T.

## Fully quit and reopen your AI app

Many steps end with "restart your AI app". Closing the window is not enough. Most apps keep running in the background, so a changed setting doesn't take effect.

- **macOS**: press Command + Q in the app, or right-click its icon in the Dock and choose Quit.
- **Windows**: close the window, then check the system tray at the bottom right (next to the clock, you may need to click ^ first). If the app's icon is there, right-click it and choose Quit or Exit.
- **Still running?** Open Activity Monitor on macOS, or press Ctrl + Shift + Esc for Task Manager on Windows, and end it there.

Then open it again.

## monash does not show up in your AI app

- **Claude Desktop or Claude Code**: run `monash setup claude` to connect again. On Windows, **fully quit** Claude from the tray first. If it still fails, look for errors under Claude Desktop, **Settings**, **Developer**.
- **Codex, Cursor, VS Code, Windsurf or Gemini CLI**: run `monash connect` to see whether the app is connected. If not, run `monash connect codex` (or the app's name) and [restart the app](/study-kit/troubleshooting/#fully-quit-and-reopen-your-ai-app). If the config file has comments, it prints the entry for you to paste by hand; see [Other AI apps](/study-kit/other-clients/).

## "monash: command not found"

Open a new terminal window. The installer adds the tool folder to your PATH, but windows that were already open do not see the change. If it still fails, run `uv tool update-shell` and open another window.

## The login window will not open, or "no browser found"

Install Chrome or Edge. If your browser lives somewhere unusual, point to it:

```bash
monash config browser "C:\Program Files\...\chrome.exe"
```

If an earlier login window is still open, close it first.

## A file I need wasn't downloaded

Since 1.16.0, files over 300 MB, videos and any kinds you left out with `skip_types` are saved as links instead. Run `monash skipped` to see them with a number, then `monash skipped --get 3` for one file, or raise the limit with `monash sync --max-mb 2000` to get them all. See [Choose what gets downloaded](/study-kit/cli/#choose-what-gets-downloaded).

## "Another sync is running"

`monash sync FIT2109`, `monash export --sync` and `monash skipped --get` wait for the background sync in your AI app so the two never write the same folder (1.16.0 and later). Check progress with `monash status` and try again when it is done.

## "Path too long" when syncing on Windows

Windows limits full paths to 260 characters by default, and unit name, week name and file name together can go over. Keep course files somewhere shorter:

```powershell
monash config files_dir C:\Monash
monash sync
```

Files named like `CON`, `NUL` or `AUX.pdf` can't be saved on Windows at all. From 1.16.0 they get a `_` in front, for example `_CON.pdf`.

## Wrong times on an Australian campus

Moodle shows times in your account's time zone, and Study Kit assumes UTC+8. Set yours:

```bash
monash config timezone Australia/Melbourne
```

Use your own city (`Australia/Perth`, `Australia/Brisbane` and so on). Daylight saving is handled for you. [Restart your AI app](/study-kit/troubleshooting/#fully-quit-and-reopen-your-ai-app) afterwards.

## Where are Ed assignment deadlines?

Most Ed lessons have no due date. Moodle is the source of truth for deadlines. The Ed part of the weekly to-do follows your own progress: it lists unfinished lessons up to the week after the one you have reached.

## Windows says the file is in use during an update

A running program cannot be overwritten on Windows, and your AI app keeps `monash` running while it is open. Fully quit Claude Desktop from the tray (or close Codex, Cursor or whichever app you use), then run the update again in a new PowerShell window.

## No panel shows up

Panels need Study Kit 1.4.0 and an app that supports MCP Apps. Run `monash update` and [restart the app](/study-kit/troubleshooting/#fully-quit-and-reopen-your-ai-app). If the app does not support panels you still get the normal text answer, which has the same content.

## My units don't use Ed

Run `monash config use_ed false`, or in `monash setup` skip the Ed token and answer yes to "not using Ed". Sync, the to-do list and `monash doctor` stop reminding you about the Ed token, and your AI app no longer lists the Ed tools. `monash login ed` turns it back on.

## Google says "this app hasn't been verified"

That is expected for the bundled app. Click **Advanced**, then **Continue**. If Google says the app has reached its user limit, use your own Google Cloud app as the [setup guide](https://github.com/Waldo0926/monash-study-kit/blob/main/docs/google-and-attendance-setup.md) explains.

## Mail or attendance stopped updating

Run `monash doctor`: it has a line for each once they are connected, with what to fix. If a login expired, ask your AI to connect it again, or run `monash gmail login` or `monash attendance login`.

## Moodle keeps logging me out

Moodle ends the session after 4 hours with no activity, and Study Kit only renews it while your AI app is open. Run `monash keepalive install` (1.20 or later) so your computer renews it in the background; see [Keep Moodle signed in](/study-kit/ask-claude/#keep-moodle-signed-in-when-the-ai-app-is-closed). If `monash doctor` says the background keepalive needs a login, Okta wants MFA again: run `monash login` once.

## Still stuck

The MCP background log is `mcp.log` in the [data folder](/study-kit/privacy/#where-data-lives). Open an [issue](https://github.com/Waldo0926/monash-study-kit/issues) with the `monash doctor` output.

## Missing whole-course, Google or PDF content

Upgrade to 1.11.2, then use the [export troubleshooting steps](/study-kit/materials/). `--to "./exports"` or `--no-ask` skips the picker; `--format md` does not need a PDF browser. `--refresh-google` syncs online; export without `--sync` reads only local data. Google permissions, size and administrator restrictions appear in the missing-item index; retry cannot bypass sharing permissions. Re-run `monash login` if the login window was closed early; no browser reinstall is needed.
