---
title: Allocate+ 和 WES
description: 1.24.0 起可选，读 Allocate+ 的每周课表，以及 WES 的成绩、WAM 和 GPA
---

默认不开，运行过才有，两个都只读，资料只留在你自己的电脑上

- **Allocate+**：选了哪些课、分到的班、教室和老师，还有哪些课没分到班
- **WES**：每门课的分数和等级、WAM、GPA、免修的课和还没出分的课

## 先读一次

```bash
monash allocate sync
monash wes sync
```

用的是 `monash login` 那个登录窗口，学校要求登录时窗口会打开，密码填在学校自己的页面上

WES 有自己的登录，放着不动会自动退出，所以要登录得勤一些

第一次读完后[重启 AI 软件](/zh-cn/study-kit/troubleshooting/#完全退出再重开-ai-软件)，会多出 `get_class_timetable` 和 `get_academic_record` 两个工具，可以直接问“我这周有什么课？”“我哪门课分数最高？”

## 在终端里看

```bash
monash allocate show               # 接下来 7 天
monash allocate show FIT2102       # 只看一门课
monash allocate show --days 14
monash wes show
```

加 `--json` 输出 JSON

`show` 不联网，会写明上次更新的时间，换了班或出了成绩后再运行一次 `sync`

## 不会做的事

- 不会改你的选课、偏好和分班，WES 只打开成绩那一页，不打开选课表单
- Allocate+ 还会返回学校没公布的班次，这些可能会变，Study Kit 不保存
- 用[远程模式](/zh-cn/study-kit/remote/)连接的软件读不到这两样，命名 profile 和只导课程资料模式也用不了

## 删掉资料

```bash
monash allocate forget
monash wes forget
```

## 已知限制

- 两个 `sync` 命令用编的页面测过，还没有用真实账号从头到尾跑过
- 学校没有提供官方接口，页面改版后 `sync` 会报错并停下，上次读到的内容还在
- 还没分班时课表是空的，这是正常的
