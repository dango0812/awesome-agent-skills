I've written `meta.csv` with all three pages. I parsed the file to check it: every title ends in " | Tasklane" and every title and description fits within your CMS limits.

| url | title (chars) | description (chars) |
|---|---|---|
| /pricing | Project Management Pricing for Teams of 5 to 500 \| Tasklane (59) | 145 |
| /features/gantt | Gantt Chart Software with Task Dependencies \| Tasklane (54) | 139 |
| /blog/remote-standups | Remote Standup Meeting: Run It in 10 Minutes \| Tasklane (55) | 144 |

Each title and description includes the page's primary keyword. For the Gantt page, I used "Task Dependencies" in the title because "Drag-and-Drop Timelines" made it 61 characters, so the CMS would have cut it off. Drag-and-drop timelines are mentioned in the description instead.

The descriptions contain commas, so they're wrapped in double quotes. Any CSV importer will handle that correctly.
