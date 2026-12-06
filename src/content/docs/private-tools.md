---
title: Tools I only run for myself
description: ed-digest and monash-study-mcp are private. What they do, and which public tool to use instead.
---

Two of my tools are private because they run on my own server with my own course data. They are not available to install, but the useful parts are already in the public tools.

## ed-digest

A daily digest of my Ed forums: it syncs posts on a schedule, stores them in a database and builds a dashboard, with an optional AI pass I trigger by hand to sort what matters.

**Use instead:** [Ed Web](/ed-web/) for reading and searching in the browser, or [Study Kit](/study-kit/) to ask your AI app what is new on Ed.

## monash-study-mcp

The server version of Study Kit's Moodle side. It keeps my course files synced and lets me reach them from Claude on any device.

**Use instead:** [Study Kit](/study-kit/). Since version 1.1.0 both share the same code, so fixes in one reach the other. From 1.4.0 Study Kit also has an optional remote mode, so you can reach your own copy from ChatGPT, or Claude on the web and phone, the same way. See [Remote mode](/study-kit/remote/). From 1.5.0 it also has the school mail and attendance parts I used to run only on my server; see [School mail and attendance](/study-kit/mail-attendance/). Both can zip a unit's Ed materials: Study Kit with `monash ed export` from 1.7.0, and my server copy by handing Claude a download link that lasts one hour.

## Why not host them for everyone?

A hosted version would mean keeping every student's Ed token and Moodle login on my server. If that server were ever broken into, everyone's accounts would be exposed. Study Kit runs on your own computer instead, so your login never leaves it.
