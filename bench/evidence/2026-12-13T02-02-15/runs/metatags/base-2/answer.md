I've written `meta.csv` with the url, title and description for all three pages. I parsed the file back and checked it: every title ends in " | Tasklane" and fits the CMS limits of 60 characters for titles and 155 for descriptions.

| url | title (chars) | description (chars) |
|---|---|---|
| /pricing | Project Management Pricing for Teams of 5-500 \| Tasklane (56) | 121 |
| /features/gantt | Gantt Chart Software: Drag-and-Drop Timelines \| Tasklane (56) | 150 |
| /blog/remote-standups | Remote Standup Meeting: Run It in 10 Minutes \| Tasklane (55) | 134 |

Each page's main keyword starts its title and also appears in its description. All fields are wrapped in double quotes so the commas in the descriptions don't split columns when the CMS imports the file.

One wording choice to check: the Gantt description says users can "see how every change affects your schedule." That isn't in `pages.md`, so cut it if the feature doesn't work that way.
