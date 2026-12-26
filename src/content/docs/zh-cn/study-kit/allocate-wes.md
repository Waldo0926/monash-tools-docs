---
title: Allocate+ 和 WES
description: 1.24.0 起可选，读 Allocate+ 的每周课表，以及 WES 的成绩、WAM 和 GPA，还能放在一页里看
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

### 读的是哪一年

学校每年的课放在不同的 Allocate+ 网站上，从 1.25.0 起，10 月到第二年 3 月会两年都读，再合成一份课表，跨年那几周的课就不会少，第二个网站要登录时会再让你登录一次

有一年没读到时，会留着上次的内容，并写明是哪一年，那一年没选课就不用管，想重试就先运行 `monash allocate forget`，再运行 `monash allocate sync`

用过 1.24.0 的同学请运行 `monash update`，再运行一次 `monash allocate sync`，那一版只读了其中一个网站，可能会少课

## 放在一页里看

从 1.25.0 起，对 AI 说“打开我的 Monash”，支持面板的软件会把下一节课、作业、考试、成绩、WAM、GPA 和 CGPA 放在一起

软件不支持面板的话，用浏览器打开同一页：

```bash
monash my
```

![我的 Monash：最上面是下一节课、最近要交、考试、WAM、GPA 和 CGPA，下面是一周的课、作业和成绩（编的数据）](../../../../assets/study-kit/panel-my.png)

从 1.26.0 起，这一页还会提醒你把三个系统都接上：

- 写明连好了几个、接着登录哪个，没登录的有一张卡片，写着要运行的命令，点**复制**就能粘贴到终端
- Moodle 某门课没读到时，会写明是哪门课、少了作业还是分数，老师没开放成绩的课不算没读到
- 课表超过 7 天、成绩超过 30 天没更新，会提醒重新登录，旧的内容照样显示
- 右上角可以选**浅色**、**深色**或自动，自动在浏览器里随时间变，在对话里跟着 AI 软件
- **马莫课室课表**和**澳莫课室课表**会打开学校查课室的网站

![我的 Monash 只接了一个系统：Moodle 和 WES 各有一张卡片，写着要运行的命令和复制按钮（编的数据）](../../../../assets/study-kit/panel-my-signin.png)

- 课表和成绩用的是上次读到的，作业和 Moodle 分数在打开时现读
- CGPA 是马来西亚的算法，用每门课的等级算出来的，WES 上只有 GPA，所以 CGPA 当参考
- 考试那张卡显示的是 Moodle 上的测验和考试，不是学校的正式考试时间表
- 这一页是 `data/campus/` 里的一个文件，只有你能读，运行下面任意一个 `forget` 都会删掉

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

- 两个 `sync` 命令都用真实账号跑过，不过那个账号还没分到班，2026 年网站上的真实课程目前只用编的数据测过
- 学校没有提供官方接口，页面改版后 `sync` 会报错并停下，上次读到的内容还在
- 还没分班时课表是空的，这是正常的
