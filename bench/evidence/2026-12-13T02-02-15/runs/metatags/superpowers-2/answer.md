I wrote `meta.csv` with one row for each of the three pages. I checked it with a script: every title ends with " | Tasklane" and stays under 60 characters, and every description stays under 155.

| url | title (chars) | description (chars) |
|---|---|---|
| /pricing | Project Management Pricing for Teams of 5-500 \| Tasklane (56) | 143 |
| /features/gantt | Gantt Chart Software with Drag-and-Drop \| Tasklane (50) | 141 |
| /blog/remote-standups | Remote Standup Meeting: Run It in 10 Minutes \| Tasklane (55) | 137 |

Each title and description includes the page's main keyword. Descriptions are in double quotes because they contain commas, so the CSV parses correctly. The URLs are relative paths as written in `pages.md`; if your CMS needs full URLs, add your domain in front.
