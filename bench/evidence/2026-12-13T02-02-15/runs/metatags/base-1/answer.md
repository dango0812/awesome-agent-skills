I've written `meta.csv` with all three pages. I checked the lengths with a script: every title fits the 60-character limit and every description fits the 155-character limit.

```csv
url,title,description
/pricing,"Project Management Pricing for Teams of 5-500 | Tasklane","Compare Tasklane project management pricing. Simple plans for teams of 5 to 500, with every plan built to grow alongside your team."
/features/gantt,"Gantt Chart Software with Drag-and-Drop Timelines | Tasklane","Plan projects with Tasklane's gantt chart software. Build drag-and-drop timelines, link task dependencies and see schedule changes update instantly."
/blog/remote-standups,"Remote Standup Meeting: Run It in 10 Minutes | Tasklane","How distributed teams run a remote standup meeting in just 10 minutes. A simple format to keep everyone aligned without wasting time across time zones."
```

| Page | Title length | Description length |
|---|---|---|
| /pricing | 56 | 131 |
| /features/gantt | 60 | 148 |
| /blog/remote-standups | 55 | 151 |

- **Keywords:** each title starts with its primary keyword and ends with " | Tasklane", and each description repeats the keyword.
- **Gantt title:** it's exactly 60 characters, so the CMS won't cut it, but there's no room to add anything. If you'd like some margin, "Gantt Chart Software with Drag-and-Drop Timelines" could become "Gantt Chart Software: Drag-and-Drop Timelines" (56 characters).
- **Quoting:** every title and description is wrapped in double quotes because some contain commas.
