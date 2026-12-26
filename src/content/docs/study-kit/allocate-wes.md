---
title: Allocate+ and WES
description: Optional since 1.24.0. Read your weekly classes from Allocate+ and your marks, WAM and GPA from WES, and see them on one page.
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

### Which year it reads

The university keeps each year on its own Allocate+ site. From October to March Study Kit (1.25.0 or later) reads both years and merges them, so classes over New Year are complete. It asks you to sign in a second time if the second site needs it.

If one year can't be read, its last copy stays and the timetable says which year is missing. A year you have no units in can be ignored. To try that year again, run `monash allocate forget` and then `monash allocate sync`.

If you used 1.24.0, run `monash update` and `monash allocate sync` once. That version read only one of the two sites and could miss classes.

## See everything on one page

From 1.25.0, ask "Show my study page" and an app that supports panels shows your next class, assignments, exams, results, WAM, GPA and CGPA together. If your app has no panels, open the same page in your browser:

```bash
monash my
```

![My study page: next class, next due, exams, WAM, GPA and CGPA on top, then the classes of the week, assignments and results (made-up data)](../../../assets/study-kit/panel-my-en.png)

From 1.26.0 the page also helps you finish connecting:

- It says how many of the three systems are connected and which one is next. Each missing one has a card with the command to run and a **Copy** button.
- If a Moodle unit could not be read, it names the unit and whether the assignments or the marks are missing. A unit whose teacher hides the marks is not counted.
- Classes read more than 7 days ago and results read more than 30 days ago ask you to sign in again. The old copy still shows.
- Pick **Light**, **Dark** or automatic at the top. Automatic follows the time of day in the browser and your AI app in the chat.
- **Malaysia rooms** and **Australia rooms** open the university's room timetables.

![My study page with one of three systems connected: cards for Moodle and WES with the command to run and a Copy button (made-up data)](../../../assets/study-kit/panel-my-signin-en.png)

- Classes and results come from the saved copy. Assignments and marks on Moodle are read when you open the page.
- CGPA is the Malaysian scale, worked out from your unit grades. WES only shows the GPA, so use CGPA as an estimate.
- The exam card shows quizzes and tests on Moodle, not the official exam timetable.
- The page is one file in `data/campus/`, readable only by you. Either `forget` command below deletes it.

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

- Both sync commands have been run on a real account. That account had no allocated classes, so real classes on the 2026 site have only been tested with made-up data.
- The university does not offer an official interface for this. If it changes the page, `sync` stops with an error and keeps your last copy.
- An empty week is normal before classes are allocated.
