I've written `meta.csv` with a header row and one row for each of the three pages. I parsed the file back as CSV and checked the lengths; every row fits the CMS limits from `pages.md`.

| url | title (limit 60) | description (limit 155) |
|---|---|---|
| /pricing | Project Management Pricing for Teams of 5 to 500 \| Tasklane (59) | 136 |
| /features/gantt | Gantt Chart Software with Drag-and-Drop Timelines \| Tasklane (60) | 151 |
| /blog/remote-standups | Remote Standup Meeting: Run It in 10 Minutes \| Tasklane (55) | 141 |

- **Titles:** each starts with its primary keyword and ends with " | Tasklane". The gantt title is exactly 60 characters, so there's no room left to add anything to it.
- **Descriptions:** each includes the primary keyword. They are in quotes because they contain commas, and they use plain characters only, so pasting won't produce garbled symbols.
- **Facts:** I only used what `pages.md` says: the 5–500 team sizes, drag-and-drop timelines with dependencies, and the 10-minute standup for distributed teams. I didn't add any prices, plan names or other features.
- **URL format:** the `url` column uses the paths exactly as written in `pages.md`, starting with "/". If your CMS needs full URLs with the domain, those values will need it added.
