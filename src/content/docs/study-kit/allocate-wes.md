---
title: Allocate+ and WES
description: Optional since 1.24.0. Read your weekly classes from Allocate+ and your marks, WAM and GPA from WES.
---

Optional and off until you run it. Both are read-only and stay on your own computer.

- **Allocate+**: the units you are enrolled in, your allocated classes with room and teacher, and the classes that have no group yet.
- **WES**: marks and grades for every unit, WAM, GPA, exempted units and units still in progress.

## Read them once

```bash
monash allocate sync
monash wes sync
```

Study Kit uses the same login window as `monash login`. If the school asks you to sign in, the window opens and you type your password on the school's own page. WES has its own login and signs you out when idle, so expect to sign in there more often.

[Restart your AI app](/study-kit/troubleshooting/#fully-quit-and-reopen-your-ai-app) after the first sync. Two new tools appear, `get_class_timetable` and `get_academic_record`, and you can ask "What classes do I have this week?" or "Which of my units has the highest mark?".

## Look at them in the terminal

```bash
monash allocate show               # the next 7 days
monash allocate show FIT2102       # one unit
monash allocate show --days 14
monash wes show
```

Add `--json` for JSON output. `show` never goes online. It prints when the copy was last updated, so run `sync` again after classes change or results come out.

## What it will not do

- It never changes your enrolment, preferences or allocations. In WES it only opens the results page, not the enrolment form.
- Allocate+ also sends class options the university has not released. They can still change, so Study Kit does not save them.
- [Remote mode](/study-kit/remote/) apps cannot read either of them. Named profiles and materials-only mode cannot use them.

## Remove the data

```bash
monash allocate forget
monash wes forget
```

## Limits

- The two sync commands were tested on made-up pages. They have not been run from start to finish on a real account yet.
- The university does not offer an official interface for this. If it changes the page, `sync` stops with an error and keeps your last copy.
- An empty week is normal before classes are allocated.
