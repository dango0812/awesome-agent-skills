I wrote `meta.csv` with one row for each of the three pages. I parsed the file back as CSV, and every row ends with " | Tasklane" and fits within the CMS limits:

| url | title (chars) | description (chars) |
|---|---|---|
| /pricing | Project Management Pricing for Teams of 5 to 500 \| Tasklane (59) | 131 |
| /features/gantt | Gantt Chart Software with Drag-and-Drop Timelines \| Tasklane (60) | 138 |
| /blog/remote-standups | Remote Standup Meeting: Run It in 10 Minutes \| Tasklane (55) | 124 |

- **Keywords:** each title starts with the page's primary keyword, and the descriptions use it naturally.
- **Descriptions:** each one says something different from its title, and I used only facts from `pages.md` (no free trials, prices or features I couldn't verify). Descriptions with commas are in quotes, so the CSV pastes cleanly.
- **Gantt title:** it's exactly 60 characters, which is right at the cutoff. If you want some margin, "Gantt Chart Software: Drag-and-Drop Timelines | Tasklane" is 56.
- **URLs:** I kept them as relative paths, the way `pages.md` lists them. If your CMS needs full URLs, add your domain in front.
