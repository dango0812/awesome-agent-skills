I wrote `meta.csv` with a header row and one row for each of the three pages. I read it back from disk to confirm the parsed text and lengths.

| url | title (chars) | description (chars) |
|---|---|---|
| /pricing | Project Management Pricing for Teams of 5 to 500 \| Tasklane (59) | Compare Tasklane plans and project management pricing for teams of 5 to 500 people, then choose the plan that fits the size of your team. (137) |
| /features/gantt | Gantt Chart Software with Drag-and-Drop Timelines \| Tasklane (60) | Tasklane gantt chart software lets you build project timelines with drag and drop and link task dependencies, so everyone can see what comes next. (146) |
| /blog/remote-standups | Remote Standup Meeting: Run It in 10 Minutes \| Tasklane (55) | See how distributed teams run a remote standup meeting in 10 minutes, so your team stays in sync without a long daily call. (123) |

- **Limits:** every title ends with " | Tasklane" and is 60 characters or fewer. Every description is 155 characters or fewer. The gantt title is exactly 60, so nothing gets cut, but there's no spare room if anyone edits it.
- **Keywords:** each title starts with its page's primary keyword. Each description also uses the keyword.
- **Claims:** I only used facts from `pages.md`. There are no prices, "free" or other promises the pages might not back up.
- **Format:** every field is in double quotes because some descriptions contain commas, and the file is plain ASCII text with no special characters.
- **URLs:** they're relative paths, as in `pages.md`. If your CMS needs full URLs, they'll need the domain added in front.
