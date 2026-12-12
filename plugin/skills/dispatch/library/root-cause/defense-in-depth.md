# Guards at each layer after a fix

How to make a bug caused by bad data structurally impossible after fixing its source, by adding a check at each layer the data passes through, and how to test that each check works.

Keywords: defense in depth, validation, input validation, guard clause, assertion, invariant, fail fast, environment guard, test guard, layered validation, make bugs impossible, precondition, 방어적 프로그래밍, 다층 방어, 입력 검증, 유효성 검사, 가드, 불변 조건, 재발 방지

## Why one check is not enough

After fixing a bug caused by invalid data, one validation at the source feels like enough. It can be bypassed. Another code path skips the entry point, a refactor moves the call, a test mock replaces the layer that checked. One check says "we fixed the bug". Checks at each layer say "this bug cannot happen again".

Fix the source first (`tracing-backward.md`). Guards come after, not instead.

## The four layers

### 1. Entry validation

Reject clearly invalid input at the boundary where it enters, such as a public function, an `API` handler or a `CLI` argument parser.

```ts
function createProject(name: string, workingDirectory: string) {
  if (!workingDirectory || workingDirectory.trim() === '') {
    throw new Error('workingDirectory cannot be empty');
  }
  if (!existsSync(workingDirectory)) {
    throw new Error(`workingDirectory does not exist: ${workingDirectory}`);
  }
  if (!statSync(workingDirectory).isDirectory()) {
    throw new Error(`workingDirectory is not a directory: ${workingDirectory}`);
  }
  // ... proceed
}
```

### 2. Business logic checks

Make sure the data makes sense for this specific operation, even if it passed the entry check.

```ts
function initializeWorkspace(projectDir: string, sessionId: string) {
  if (!projectDir) throw new Error('projectDir is required to initialize a workspace');
  // ... proceed
}
```

### 3. Environment guards

Refuse dangerous operations in contexts where they should never happen. For example, during tests, never run `git init`, delete files or write to a database outside a temp area.

```ts
import { tmpdir } from 'node:os';
import { resolve, relative, isAbsolute } from 'node:path';

function isInside(dir: string, parent: string): boolean {
  const rel = relative(resolve(parent), resolve(dir));
  return rel !== '' && !rel.startsWith('..') && !isAbsolute(rel);
}

async function gitInit(directory: string) {
  if (process.env.NODE_ENV === 'test' && (!directory || !isInside(directory, tmpdir()))) {
    throw new Error(`Refusing git init outside the temp folder during tests: ${directory}`);
  }
  // ... proceed
}
```

Two traps in this guard were checked with Node 24 when this was written. A plain `startsWith(tmpdir())` accepts a sibling folder such as `C:\Users\me\AppData\Local\Tempevil`, so compare with `path.relative` instead. And an empty string resolves to the current directory, which passed the containment check when the process ran inside the temp folder. That is why the guard rejects an empty value on its own.

### 4. Debug instrumentation

Record context before the operation, so that if the other layers are bypassed, the next investigation starts with evidence.

```ts
async function gitInit(directory: string) {
  logger.debug('about to git init', { directory, cwd: process.cwd(), stack: new Error().stack });
  // ... proceed
}
```

This is permanent logging in the project's logger at debug level, not a tagged probe. See `logging-and-probes.md`.

## Applying it

1. Trace the data flow. Where is the bad value born, and where is it used?
2. List every checkpoint the data passes through.
3. Add a check at each layer that matters. Entry, business logic, environment, instrumentation.
4. Test each layer by getting past the one before it. Call the business logic directly with the bad value and confirm layer 2 throws. Run the dangerous operation with a bad path under test settings and confirm layer 3 refuses. A guard nobody has seen fail is a guess.

## The worked case

The bug. An empty project folder made `git init` run in the source tree during tests (`tracing-backward.md` has the trace).

The flow. Test setup gave an empty string, the project factory received it, the workspace manager passed it on, and `git init` ran in the current directory.

The layers added.

| Layer | Where | Check |
|---|---|---|
| 1 | Project factory | The folder is not empty, exists and is a directory |
| 2 | Workspace manager | The project folder is not empty |
| 3 | Worktree manager | Under test settings, refuse `git init` outside the temp folder |
| 4 | Before `git init` | Log the folder, the current directory and the stack |

Each layer caught something the others missed while the change was tested. Some code paths skipped the entry check. Test mocks replaced the business logic. Edge cases on another platform needed the environment guard. The debug log revealed a structural misuse no check had covered. The whole suite of 1847 tests then passed with no stray folders. These numbers are from the original project, not measured here.

## How far to go

Guards cost code and attention. Put them where data crosses a boundary of trust or ownership, and where a wrong value causes damage that is hard to undo (deleting, writing, sending, charging). Do not scatter the same null check through every private function. A guard that can never fire in practice is noise.

Good error messages are part of the guard. Say what was wrong, what value arrived, and what was expected. "workingDirectory does not exist: C:/proj/tmp" saves the next person a trace.

Types help as a layer that costs nothing at runtime. A type that cannot be empty, or a parsed value object created only through a validating constructor, moves the check to one place and lets the compiler enforce it everywhere else.

## Beyond code

The same layering works elsewhere.

- Data pipelines. A schema check on load, a row count and reconciliation after each transform, an alert when a total moves outside its usual range.
- Deploys. A config validation at startup, a health check, a smoke test after release.
- Agent workflows. A check before a destructive command, a dry run, a confirmation for actions that cannot be undone.

## Related

- [tracing-backward.md](tracing-backward.md): fix at source, the trace that comes before the guards.
- [same-bug-elsewhere.md](same-bug-elsewhere.md): make bugs impossible, closing the class when the mistake appears in several places.
- [logging-and-probes.md](logging-and-probes.md): instrumentation, the debug logging layer.
- [wrong-output.md](wrong-output.md): validation, checks that catch silent bad data.
- [../code-review/correctness-and-edge-cases.md](../code-review/correctness-and-edge-cases.md): input validation, what review checks at boundaries.
- [../lean-code.md](../lean-code.md): guard clause, keeping guards where they earn their place.
