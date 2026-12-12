# Components and their states

How to shape a component so it does one job well, and how to design, build and prove every state it can be in, from hover to empty to failed.

Keywords: component, component api, props, composition, interaction states, focus, disabled, loading, skeleton, empty state, error state, partial state, success state, optimistic update, toast, snackbar, confirmation dialog, undo, state matrix, 컴포넌트, 상태, 로딩 상태, 빈 상태, 에러 상태, 비활성화, 스켈레톤, 토스트, 확인 대화상자, 되돌리기 토스트, 삭제 확인

## Why states, not screens

A design review usually shows the full, happy frame. Users meet the others. The first visit is empty, the train tunnel is slow, the request fails, and somebody's company name is 400 characters long. Two of Nielsen's usability heuristics are about exactly these frames: show the status of the system, and help people recognize, diagnose and recover from errors.

A state is done when it is designed, built and has evidence, meaning a screenshot, a Storybook story or a test that renders it. "We will handle that later" counts as missing. The state matrix, its evidence rules and the finish sign off live in [browser-qa-of-ui.md](browser-qa-of-ui.md). This file is about what each state should be and how to build it.

## Shape the component first

### One job, composed from parts

Give each component one job. Prefer composition, where the caller arranges small parts, over a single component configured by a long list of props.

```tsx
// Composable: the caller decides what goes where
<Card>
  <CardHeader>
    <CardTitle>Tasks</CardTitle>
  </CardHeader>
  <CardBody>
    <TaskList tasks={tasks} />
  </CardBody>
</Card>

// Over-configured: every new need becomes another prop
<Card title="Tasks" headerVariant="large" bodyPadding="md" content={<TaskList tasks={tasks} />} />
```

A focused item component takes data and callbacks, and nothing else.

```tsx
export function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  return (
    <li className="task-item">
      <Checkbox checked={task.done} onChange={() => onToggle(task.id)} label={task.title} />
      <Button variant="ghost" size="sm" onClick={() => onDelete(task.id)} aria-label={`Delete ${task.title}`}>
        <TrashIcon aria-hidden="true" />
      </Button>
    </li>
  );
}
```

Note the accessible name on the icon button includes the task title, so a screen reader user hearing ten delete buttons knows which is which.

### Keep data and presentation apart

A container fetches and decides which state to show. A presentational component only renders what it is given. This is what makes each state easy to render on its own in a story or a test.

```tsx
export function TaskListContainer() {
  const { tasks, isLoading, error, refetch, toggleTask, deleteTask } = useTasks();

  if (isLoading) return <TaskListSkeleton />;
  if (error) return <ErrorState message="We could not load your tasks." retry={refetch} />;
  if (tasks.length === 0) return <EmptyState title="No tasks yet" action={<CreateTaskButton />} />;

  return <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />;
}
```

The order of the checks matters. Loading before error before empty, so a failed request never shows "No tasks yet", which would be a lie.

### Component API checklist

- Name it by its role in the product (`InvoiceStatus`), not by its look (`GreenPill`).
- Variants come from a small closed set (`size: 'sm' | 'md' | 'lg'`, `tone: 'neutral' | 'danger'`). A pile of booleans such as `isPrimary isLarge isDanger` creates combinations nobody designed. Composition patterns that replace boolean props are in [react-patterns-and-composition.md](react-patterns-and-composition.md).
- Pass through native attributes and refs, so callers can add `aria-*`, `data-*`, `id` and `name` without a new prop each time.
- Decide controlled or uncontrolled on purpose. Controlled (`value` plus `onChange`) when a parent must know every change. Uncontrolled (`defaultValue`) when it only needs the result.
- Require an accessible name wherever there is no visible text.
- Use the house tokens for every color, space, radius and size. No raw hex values and no off-scale pixels such as `13px`.
- Colocate the parts of a component in one folder, for example `task-list.tsx`, `task-list.test.tsx`, `task-list.stories.tsx`, `use-task-list.ts` and `types.ts`. File names are kebab-case, as [frontend-naming-and-types.md](frontend-naming-and-types.md) says, unless the repo already uses another style.
- Split a component that passes about 200 lines. That number is a smell, not a rule; the real test is whether it still has one job.
- Props passed through more than about three levels of components that do not use them is a sign to restructure or use context. Where state should live is in [frontend-engineering.md](frontend-engineering.md).

## Every state a component can be in

| State | What the user should see | How to build it |
|---|---|---|
| Default | The resting look, from the design system | Tokens only |
| Hover | A visible change on pointer devices | Gate hover effects with `@media (hover: hover)` so touch screens do not get stuck hover styles |
| Focus visible | A clear focus ring, never removed without a replacement | `:focus-visible`, a ring with at least 3 to 1 contrast against its surroundings |
| Active or pressed | Feedback at the moment of the press | `:active`, a slightly darker fill or a small scale |
| Selected or checked | Which item or option is on | A real control (`checkbox`, `radio`) or `aria-selected` and `aria-pressed` on the right roles |
| Disabled | That it cannot be used, and why | `disabled` on native controls, plus a visible reason nearby |
| Read only | The value, which can be copied but not changed | `readonly` on inputs, still focusable |
| Loading | That something is coming, in the shape it will take | Skeleton sized like the content, or an inline spinner for short waits |
| Busy or submitting | That the action is in progress, and that a second click will not repeat it | Disable the trigger and show progress in place, for example "Saving…" |
| Empty | Why it is empty and what to do next | A message plus the next action |
| Error | What happened and what to do, with the input kept | Message near the cause, a retry, input preserved |
| Partial | What loaded and what did not | Render what you have, mark the failed part with its own retry |
| Success | That it worked | An inline confirmation, a moved item, or a status message |
| Long content | The longest real value, readable | Wrap by default; truncate only with a way to read the whole value |
| Offline or stale | That data may be old | A banner or badge with the age of the data and a refresh |
| No permission | That this exists but is not theirs to use | Hide the action or explain who can grant access; never a dead button |

Hover, focus and pressed work best as one system. Material Design 3 models them as state layers, an overlay of fixed opacity laid over any component, so every component gets them the same way. Whatever system you use, focus must never depend on hover, because keyboard users never hover.

## What good looks like, state by state

### Loading

Nielsen's response time limits are still the baseline. Under about 0.1 seconds feels instant, so show nothing. Around 1 second the user notices the wait but keeps their train of thought, so show the layout that is coming once the wait passes about a second. Past about 10 seconds attention wanders, so show real progress and let the user do something else.

- Use skeletons for content and spinners for short actions. A skeleton sized like the real content keeps the layout from jumping when data arrives.
- Delay the skeleton by a few hundred milliseconds so a fast response does not flash it.
- Keep the area's height stable. Layout shift on load is a measured metric, see [frontend-performance-and-web-vitals.md](frontend-performance-and-web-vitals.md).
- Announce loading once, not per placeholder.
- The visually hidden label below names the region for anyone who reaches it. A live region that is mounted with its text already inside is often not announced at all, so when the wait itself must be heard, keep one status region in the page from the start and change its text ("Loading tasks", then "12 tasks loaded").

```tsx
function TaskListSkeleton() {
  return (
    <div role="status" aria-busy="true">
      <span className="visually-hidden">Loading tasks</span>
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="skeleton-row" aria-hidden="true" />
      ))}
    </div>
  );
}
```

### Empty

Say why the area is empty and give the next action, for example "No invoices yet. Create your first invoice." Separate three cases, because they need different words.

| Kind of empty | Example | What to offer |
|---|---|---|
| First use | A new account with no projects | What this area is for and a create button |
| No results | A search or filter that matched nothing | The query, a way to clear filters, suggestions if you have them |
| Cleared by the user | Inbox zero, all tasks done | A quiet confirmation, no push to do more |

An empty state is also what a list shows after the user deletes its last item, so test that path. And a network failure must never show an empty state. If the request failed, show the error.

### Error

Say what happened and what to do, in the product's voice. No apologies that say nothing, no vague "Something went wrong" when you know more. Keep everything the user typed. Put field errors next to the field and, on long forms, a summary at the top that links to each field (the error summary pattern from the GOV.UK Design System). The words themselves are in [ux-copy.md](ux-copy.md), and form errors in detail are in [forms.md](forms.md).

### Disabled

A disabled control needs a visible reason close to it, or it should not be disabled. Disabled text is exempt from the WCAG contrast minimum, and Material 3 renders disabled content at 38 percent opacity, which is often unreadable. Two better patterns. Keep the button enabled and explain what is missing when it is pressed. Or keep it disabled and put the reason in text beside it, such as "Add a payment method to publish". Native disabled buttons are also skipped by the Tab key, so a keyboard user may never find out the button exists; `aria-disabled="true"` on an enabled button keeps it focusable while you block the action in code.

### Busy and submitting

Disable the trigger and show progress in place ("Sending…"). Keep the control's width stable so the layout does not jump when the label changes. A double click must not create two orders. Guard it in code as well as in the interface, and make the server side idempotent where money or messages are involved.

### Long content

Test with the longest real value you can find: a German compound word, a 500 row table, a three line product name, an email address with no break points. Wrap by default. Truncate only with an ellipsis and a way to read the whole value, such as a tooltip, a `title`, or an expanding row. In flex layouts a text child needs `min-width: 0` before it can shrink and truncate.

### Success

After an action the user must be able to tell it worked. The best signal is the change itself: the item moves, the counter updates, the form becomes the saved view. A short status message works when the change is off screen. Keep success quiet. No exclamation marks, no confetti for routine work.

## Optimistic updates

For quick, reversible actions such as toggling a task, update the screen at once and roll back if the server says no. The user gets speed and still learns about a failure.

```tsx
function useToggleTask() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: toggleTask,
    onMutate: async (taskId) => {
      await queryClient.cancelQueries({ queryKey: ['tasks'] });
      const previous = queryClient.getQueryData(['tasks']);
      queryClient.setQueryData(['tasks'], (old: Task[]) =>
        old.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t)),
      );
      return { previous };
    },
    onError: (_err, _taskId, context) => {
      queryClient.setQueryData(['tasks'], context?.previous);
      // also tell the user, for example a status message "Could not update the task"
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['tasks'] }),
  });
}
```

This uses TanStack Query (React Query v5 API). React 19 also has `useOptimistic` for the same idea with server actions. Do not use optimistic updates for payments, sending messages to other people, or anything that cannot be undone. Show the busy state there instead and wait for the server.

## Feedback messages

Pick the lightest message that the user will still notice.

| Message | Use for | Rules |
|---|---|---|
| Inline, next to the cause | Field errors, a failed row, a saved setting | First choice whenever there is a place to put it |
| Banner at the top of a region | A problem affecting the whole page, offline, stale data | Stays until the problem is gone or dismissed |
| Toast or snackbar | Confirmation of an action whose result is off screen, an undo window | Short, never the only place important information appears |
| Modal dialog | A decision the user must make before going on | Rare. Interrupting is expensive |

Toast rules.

- Use a live region. `role="status"` is polite and right for confirmations. `role="alert"` is assertive and only for urgent errors. The live region must already be in the page before the message is inserted, or many screen readers stay silent.
- Give it a close button and let it stay while it has hover or focus.
- Auto dismiss only messages that are not needed later. A common default is about five seconds, longer for longer text. That is a convention, not a standard. If a time limit hides something the user needs, WCAG 2.2.1 Timing Adjustable applies.
- Never put the only path to an action, such as undo, in a toast that vanishes. Offer it somewhere stable too.
- Stack several toasts in order instead of replacing one with the next, and cap how many show at once.
- Success, warning and error look different by more than color, with an icon or a word.

## Confirmation, undo and destructive actions

A destructive action needs either a confirmation or an undo window. Never delete immediately with no way back.

- Prefer undo for frequent, low risk actions (archive, remove from list). It keeps the flow fast.
- Use a confirmation for rare, high cost actions (delete a project, cancel a subscription). Name the action and the object, and say what cannot be recovered. Exact wording is in [ux-copy.md](ux-copy.md).
- For the most dangerous actions, ask the user to type the name of the thing. The confirm button stays disabled until it matches.
- If the delete is blocked, for example because other records depend on it, say why and what to do first.
- Bulk actions. A toolbar appears when rows are selected and disappears when none are. Bulk delete always confirms with the count. On paged lists, offer "select all 240 results" explicitly rather than silently selecting only the visible page.
- Soft delete. Archived items leave the active list, appear under an archived filter, can be restored, cannot be edited while archived, and can be permanently deleted from there.
- In place editing. Enter saves, Escape cancels and restores the original value. Leaving a page with unsaved changes asks first.
- Concurrent edits. If someone else changed the record, show a conflict message instead of silently overwriting their work.

## Notifications and badges

- A badge shows the unread count, drops by one when an item is read, and disappears at zero. Cap the display ("99+").
- Opening the bell shows the list. Clicking an item goes to its context. "Mark all as read" clears the badge.
- The panel closes on Escape and on a click outside, and returns focus to the bell.
- An empty notification list says so plainly.
- A notification center adds filters (unread, by type), "load more" or paging, and a confirmed "clear all" that ends in the empty state.

## Proving each state

Force each state on purpose instead of waiting for it to happen.

- Mock the network. In Playwright, `page.route()` can return a 500, a slow response or an empty list. In unit tests, use the project's mock layer.
- Control time. Playwright's `page.clock` can fast forward through autosave intervals and toast timeouts without real waiting.
- Write one story per state in Storybook, or one fixture per state, so the states also serve as visual regression baselines.
- Scenarios worth having for any data view: skeleton then data, error then a successful retry, slow network keeping the skeleton, empty list with its call to action, empty after deleting the last item, and a network error that shows the error state and not the empty one.
- Screenshot each state at a narrow and a wide width. How to run the browser pass is in [../verify-work/browser-checks.md](../verify-work/browser-checks.md) and [../verify-work/playwright-scripts.md](../verify-work/playwright-scripts.md).

## Excuses to refuse

| What gets said | Why it does not hold |
|---|---|
| "Accessibility is a nice to have" | It is a legal requirement in many places and a basic quality bar everywhere |
| "We will make it responsive later" | Retrofitting layout is far harder than building it in from the start |
| "The design is not final, so I skip styling" | Use the design system defaults. Unstyled UI gives reviewers a broken first impression |
| "It is just a prototype" | Prototypes become production code. Build the base right |
| "The generic default look is fine for now" | It reads as low quality. Use the project's own system from the first commit |

## Red flags

- Only the happy path exists, with loading, empty and error "to do".
- A blank area while data loads, or a spinner that replaces the whole page for a small update.
- "No results" shown when the request failed.
- A disabled button with no reason.
- A click with no visible response for a second or more.
- Color as the only sign of state, such as red and green with no text or icon.
- Focus styles removed, or shown only on hover.
- A component past a few hundred lines doing several jobs.

## Check

1. Every surface has its states listed and each one was seen rendered, at narrow and wide widths.
2. Loading keeps the layout stable, empty explains and offers the next step, error keeps the input and offers a retry.
3. Every disabled control has a visible reason or is replaced by an explanation on press.
4. Busy actions cannot be repeated by double clicking.
5. Destructive actions confirm or offer undo.
6. Status messages use a live region that exists before the message.
7. The longest real content fits or wraps without clipping.
8. The component renders with no console errors, every control is reachable with Tab, and the page reads sensibly to a screen reader. Widths checked at 320, 768, 1024 and 1440 pixels. Spacing, color and type follow the project's design system, and the browser's accessibility checker or axe reports nothing new.
9. Verify with what the project already has (its tests, type check, lint and stories). Do not install a test runner or checker only to check your own work; review the rest against this list and say in the report which checks you could not run.

## Related

- [browser-qa-of-ui.md](browser-qa-of-ui.md), state matrix, the required states by kind and the evidence each state needs.
- [forms.md](forms.md), validation error, form states from focus to server error.
- [ux-copy.md](ux-copy.md), empty state, the words for empty, error and confirmation messages.
- [data-display-and-tables.md](data-display-and-tables.md), empty state, loading and empty states of tables, lists and dashboards.
- [accessibility-screen-readers-and-aria.md](accessibility-screen-readers-and-aria.md), live region, roles and announcements for status messages.
- [accessibility-keyboard-and-focus.md](accessibility-keyboard-and-focus.md), focus visible, focus styles and dialogs.
- [react-patterns-and-composition.md](react-patterns-and-composition.md), component api, compound components instead of boolean props.
- [design-tokens-and-systems.md](design-tokens-and-systems.md), component, tokens and component architecture in a design system.
- [../code-review/ui-diff-review.md](../code-review/ui-diff-review.md), interaction states, reviewing a UI diff for missing states.
