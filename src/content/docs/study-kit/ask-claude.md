---
title: What to ask your AI
description: Example questions for deadlines, course files, Ed, grades and upkeep. Use your own words; the AI picks the tool by meaning.
---

Ask in your own words. The AI picks tools by meaning, not keywords, so "anything due this week" and "did I forget to submit something" both reach the to-do list. These are only examples.

## This week

| You can ask | What it checks |
| --- | --- |
| "What do I need to do this week?" | Deadlines, work you may have missed, unfinished Ed lessons, latest announcements |
| "What's due for FIT2102 in the next two weeks?" | Moodle deadlines. Works even when your Moodle login has expired |
| "Did I forget to submit anything?" | Assignment submission status |
| "What changed in my units this week?" | New or edited files, assignment instructions, moved deadlines and staff replies since earlier syncs |

## Course files

| You can ask | What it checks |
| --- | --- |
| "Which week covered monads? Which slides, which page?" | Full-text search over course files, course-notes websites, Ed lesson pages and recording transcripts, with page numbers or timestamps |
| "Pack FIT2102 assignment details, staff Ed replies and lecture snippets on fmap within a 2000-token budget" | Runs `get_unit_context_pack` with priority slots, a 10% safety margin and explicit `included`/`omitted` accounting (1.22.0 and later) |
| "What does the A2 spec ask for?" | Finds the spec and reads the pages it needs |
| "What's in week 5 of FIT2109?" | That week's files and links, from Moodle and Ed Lessons |
| "Which files weren't downloaded?" then "get the dataset one" | Files left out because they were too big, of a kind you skip, or videos. Say which ones you want and it downloads them in the background (1.16.0 and later) |
| "Where is the week 7 workshop on Moodle?" | Finds Moodle sections and activities by name and gives the link. Needs a Moodle login |
| "Zip up my FIT2109 Ed materials" / "just week 3" | Packs the synced Ed Lessons into a zip sorted by week, saves it to your Downloads folder and tells you where (1.7.0 and later) |

## Ed

| You can ask | What it checks |
| --- | --- |
| "Anything new on Ed?" | New posts and replies since you last looked |
| "Has anyone replied to my question?" | Posts you wrote or follow |
| "Has anyone asked whether A1 can use lodash?" | Searches threads and reads them in full |
| "Walk me through the FIT2109 week 3 pre-class" | A whole lesson in order: text, readings, PDFs and its quiz questions |
| "Quiz me on week 3" | Ed lesson quiz questions, one at a time |
| "Show my FIT2102 lesson progress" | Done and unfinished lessons, grouped by module |

## Grades and messages

| You can ask | What it checks |
| --- | --- |
| "What's my grade in ECW1101 so far?" | Totals, each item's mark and feedback |
| "Read what I submitted for A1 and go through the marker's comments" | Your submitted files or online text and the full feedback for that assignment |
| "Any recent announcements for AMU1010?" | Moodle announcements |
| "Has anyone messaged me on Moodle?" | Moodle messages, read-only |

## School mail and attendance (optional)

Once [connected](/study-kit/mail-attendance/):

| You can ask | What it checks |
| --- | --- |
| "Anything in my school email I need to deal with?" | Recent unread inbox mail, without promotions and social updates |
| "Find the email about my exchange application and tell me what the attachment says" | Offline search, the whole thread and the attachment text |
| "Draft a reply asking for an extension" | Shows the full draft first; it is created only after you confirm |
| "Which classes this week haven't I checked in to?" | Your classes and check-in status from the attendance portal |
| "What's the code for today's ENG1014 lab?" | Candidate codes from Moodle, Ed and school mail, each with its source |
| "I just finished the workshop, check me in with ABCDE" | Shows the class and code first; it submits only after you confirm |

## Upkeep

| You can ask | What happens |
| --- | --- |
| "Log me in to Moodle again" | Opens the login window on your computer |
| "Sync the latest" | Runs a sync now |
| "monash isn't working" | Runs the same checks as `monash doctor` |
| "Connect my school email" / "Connect my attendance" | Installs what is missing and opens the sign-in window |

## What an answer looks like

![Asked "What does Assignment 2 ask for, and how is it marked?", the AI lists what to submit, the mark split, the moved deadline and a tutor's clarification on Ed, each with its source (made-up course data)](../../../assets/study-kit/ask-assignment-en.png)

![Asked "Which week covered regression, and which page of the slides?", the AI gives the slide pages, a tutorial question and a time in the recording (made-up course data)](../../../assets/study-kit/ask-topic-en.png)

![Asked "What have staff added on Ed?", the AI lists three new staff replies this week and who wrote each (made-up course data)](../../../assets/study-kit/ask-ed-en.png)

See [Rules for assignment questions](#rules-for-assignment-questions). Recordings need to be [turned into transcripts](/study-kit/recordings/) before they show up in search.

## Panels

From Study Kit 1.4.0, three answers can also show up as a small panel in apps that support MCP Apps:

- **To-dos**: "What do I need to do this week?" shows deadline cards and lessons you have not started.

  ![The to-do panel: an assignment due soon, a possibly missed exercise and an Ed lesson not started yet, with walk-through and quiz buttons (made-up course data)](../../../assets/study-kit/panel-todo-en.png)

- **Lesson progress**: "Show my FIT2102 lesson progress" shows each module with how many lessons are done.

  ![The lesson progress panel: one progress bar per week, with buttons on each unfinished lesson (made-up course data, captured 21 November 2026)](../../../assets/study-kit/panel-progress-en.png)

- **Quiz practice**: "Help me practise the FIT1043 week 4 quiz" shows the questions with clickable options. When you finish, **Send to AI to mark** sends your choices back to the chat and the AI explains them from the lesson text.

  ![The quiz panel: question 1 with four options and the picked one outlined in blue (made-up course data, captured 21 November 2026)](../../../assets/study-kit/panel-quiz-en.png)

Your answers stay in the panel until you send them. Nothing is submitted to Ed and no lesson is marked as done. Ed does not show students the answer key, so the AI works the answers out from the lesson and says when it is unsure.

Apps without panel support still get the same text answer as before. Whether a panel appears, and whether its buttons can send messages or open links, is up to the app. From version 1.17.0 the panels show English, or Chinese if your AI app is set to Chinese.

## Ready-made prompts

In Claude's **+** menu, monash offers seven ready-made prompts. Other apps show them somewhere else, and some don't show them at all. They are: a feature overview, this week's to-dos, Ed catch-up, find a topic, quiz review, grades with feedback, and **作业要求** (assignment requirements). Give the last one an assignment name. It reads the brief, rubric and staff answers on Ed, then lists what to submit, marking criteria, deadlines, format and Ed clarifications, each with its source. Their titles are in Chinese. A preset is only sent when you click it, so it costs nothing otherwise.

In a terminal, `monash help` prints every feature with an example question and the matching command.

## Rules for assignment questions

Study Kit reads the Moodle brief and marking rubric first. On Ed, only replies from teaching staff and answers they endorse count as requirements. Other students' replies are leads. A later staff correction takes priority. If the brief and Ed disagree, the answer lists both with their dates and suggests asking staff, rather than choosing one. Each rule names its source.

These rules are in the server instructions. There is nothing to configure.

## What happens in the background

While your AI app is open, Study Kit:

- syncs Ed and Moodle every hour (new posts, replies and course files) and refreshes the search index;
- refreshes your Moodle session every 20 minutes, because Moodle logs you out after 4 idle hours;
- if you connected them, syncs school mail every 30 minutes and reads attendance on your timetable ([details](/study-kit/mail-attendance/#what-runs-by-itself)).

## When the Moodle login expires

After a shutdown or a long sleep the Moodle session expires. The AI tells you and asks whether to log in. If you agree, it opens the login window on your computer. If Okta still remembers you, it logs in silently without showing a window. You can also run `monash login` yourself.

While the login is expired, **deadlines still work** (they come from Moodle's calendar subscription link, which needs no login) and Ed is not affected.

## Keep Moodle signed in when the AI app is closed

Moodle logs you out after 4 hours with no activity. While your AI app is open, Study Kit renews the session every 20 minutes, but once you close the app nothing renews it. Study Kit 1.20 and later can do it in the background instead:

![Two timelines: without the background keepalive Moodle signs you out 4 hours after you close the AI app; with it the computer renews the session every 20 minutes and you stay signed in (illustration)](../../../assets/study-kit/keepalive-en.png)

```bash
monash keepalive install
```

- **macOS**: adds a launchd job. macOS may show a "Background Items Added" notice naming monash; that's this job.
- **Windows**: adds a task called `monash-study-kit keepalive` to Task Scheduler. It runs on battery too and doesn't flash a window.
- Every 20 minutes it renews the session. If the session already expired, for example after a night with the laptop closed, it signs back in quietly with Study Kit's own browser window profile. When Okta wants your password or MFA it stops and `monash doctor` tells you to run `monash login`. It never opens a window.
- It can't run while the computer is asleep or off. After you wake or start the computer it runs once straight away.
- `monash setup` asks whether to turn it on. `monash keepalive status` shows the last run, `monash keepalive uninstall` turns it off.
- **Linux**: it can't install itself yet. `monash keepalive install` prints a cron line instead; add it with `crontab -e`.

The Ed token doesn't expire, so Ed needs none of this. The idea of a launchd keepalive job comes from [bunizao/moodle-cli](https://github.com/bunizao/moodle-cli) (MIT).

## It cannot

Submit assignments, attempt quizzes or post on Ed. Do those on the website yourself. Mail actions and attendance check-in only run after you confirm each one.

If you also want persistent personal notes or coding/study preferences across conversations, pair Study Kit alongside a separate personal-memory MCP server inside the same AI client so Study Kit stays read-only and course files stay separated from personal memory.
