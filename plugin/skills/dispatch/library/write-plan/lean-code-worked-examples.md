# Simplicity and surgical changes, worked examples

Before and after examples of overbuilt code and drive-by edits, to calibrate how small a plan's tasks and a builder's diffs should be.

Keywords: simplicity first, overengineering, over-abstraction, speculative features, yagni, surgical changes, drive-by refactor, style drift, minimal diff, match existing style, senior engineer test, worked examples, 단순하게, 과잉 설계, 과도한 추상화, 불필요한 기능, 최소 변경, 기존 스타일 유지, 예시

The rules themselves live in `lean-code`, in its sections on choosing the approach and rules while writing. This file keeps the worked examples and the two quick tests that go with them, so a planner can see what a right-sized task looks like.

## Two quick tests

- Would a senior engineer call this overcomplicated? If yes, simplify.
- If you wrote 200 lines and 50 would do, rewrite it.
- No error handling for a scenario that cannot happen. Handle the failures you can name.

## Example 1, an abstraction for one use

Request. Add a function to calculate a discount.

The overbuilt version. An abstract strategy base class, percentage and fixed subclasses, a config dataclass with a minimum purchase and a cap, and a calculator class that wires them together. Using it takes thirty lines of setup for one multiplication.

The right size.

```python
def calculate_discount(amount: float, percent: float) -> float:
    """Discount for amount at percent, where percent runs from 0 to 100."""
    return amount * (percent / 100)

calculate_discount(100.0, 10.0)  # 10.0
```

Add the strategy pattern when a second discount type really exists, and refactor then.

## Example 2, features nobody asked for

Request. Save user preferences to the database.

The overbuilt version. A preference manager class with an injected cache, an injected validator, and flags for merging, validating and sending a change notification, plus a notification method nobody requested.

The right size.

```python
def save_preferences(db, user_id: int, preferences: dict) -> None:
    db.execute(
        "UPDATE users SET preferences = ? WHERE id = ?",
        (json.dumps(preferences), user_id),
    )
```

Add caching when performance demands it, validation when bad data appears, and merging when someone asks for it.

## Example 3, a drive-by refactor inside a bug fix

Request. Fix the crash when the email is empty.

The overreaching diff. It fixes the empty email, but also tightens the email format check to demand a dot after the at sign, adds three new username rules, rewrites the comments and adds a docstring. A reviewer can no longer see the fix, and the new rules may reject users who were valid yesterday.

The surgical diff. Only the lines that handle an empty or blank email change.

```diff
 def validate_user(user_data):
     # Check email format
-    if not user_data.get('email'):
+    email = user_data.get('email', '')
+    if not email or not email.strip():
         raise ValueError("Email required")

     # Basic email validation
-    if '@' not in user_data['email']:
+    if '@' not in email:
         raise ValueError("Invalid email")

     # Check username
     if not user_data.get('username'):
         raise ValueError("Username required")
```

If the username rules look weak, say so in the report under noticed but not touched.

## Example 4, style drift while adding logging

Request. Add logging to the upload function.

The drifting diff. It adds the log lines but also switches single quotes to double quotes, adds type hints and a docstring, reflows the whitespace and rewrites the if and else into a boolean variable. Five unrequested changes hide the one requested.

The matching diff. Logging added, everything else as it was.

```diff
+import logging
+
+logger = logging.getLogger(__name__)
+
 def upload_file(file_path, destination):
+    logger.info('Starting upload: %s', file_path)
     try:
         with open(file_path, 'rb') as f:
             data = f.read()

         response = requests.post(destination, files={'file': data})

         if response.status_code == 200:
+            logger.info('Upload succeeded: %s', file_path)
             return True
         else:
+            logger.error('Upload failed: %s, status %s', file_path, response.status_code)
             return False
     except Exception as e:
-        print(f"Error: {e}")
+        logger.exception('Upload error: %s', file_path)
         return False
```

Single quotes, no type hints, the existing if and else, the existing spacing. The only replaced line is the print the logging supersedes.

## Summary

| Principle | The mistake | The fix |
| --- | --- | --- |
| Think first | Silently assuming the format, the fields and the scope | List the assumptions and ask, see `goal-driven-execution.md` |
| Simplicity | A strategy pattern for one discount | One function until a second case exists |
| Surgical changes | Reformatting and adding rules while fixing a bug | Change only the lines that fix the reported issue |
| Goal-driven | I will review and improve the code | Write the test for bug X, make it pass, check nothing else broke |

The overbuilt versions are not wrong on their face. They follow known patterns. The problem is timing. They add complexity before it is needed, which makes the code harder to read, test and change, and slower to write. The simple versions are easy to understand and test, and can still be refactored when the need is real. Good code solves today's problem simply.

## What this means for a plan

- A task whose acceptance criteria describe one behavior produces a diff about that one behavior.
- A plan never schedules flexibility, configuration or abstraction that no requirement asks for. If the spec does not name a second case, the plan does not build for one.
- Cleanups the builder notices go into the report, or into a separate task the owner approves, never into the current task's diff.

## Related

- [goal-driven-execution.md](goal-driven-execution.md), worked examples, the think-first and verifiable-goal examples.
- [task-breakdown-and-sizing.md](task-breakdown-and-sizing.md), task sizing, keeping each task to one reviewable behavior.
- [../lean-code.md](../lean-code.md), simplicity, the full rules these examples illustrate.
- [../code-review.md](../code-review.md), scope, flagging drive-by edits in review.
