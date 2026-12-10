# Attribution models

Splits credit for conversions across marketing touchpoints with first touch, last touch, linear, time decay and position based models, compares them, and reports the gaps between platforms and the CRM honestly.

Keywords: attribution, marketing attribution, multi-touch attribution, mta, first touch, last touch, last click, linear attribution, time decay, half-life, position based, u-shaped, data-driven attribution, attribution window, lookback window, channel credit, self-reported attribution, 기여도 분석, 어트리뷰션, 멀티터치 어트리뷰션, 퍼스트 터치, 라스트 터치, 라스트 클릭, 시간 감쇠, 채널 기여도, 전환 기여

## When to open this

- Someone asks which channel deserves credit for sales, or whether to cut a channel.
- Ad platform numbers and CRM numbers disagree.
- A report needs a channel value view that a single model would bias.

## Procedure

1. Check the data. One record per journey with an id, an ordered list of touchpoints (channel, timestamp, interaction type) and whether it converted, plus revenue for converted journeys. Below about 100 converted journeys, model results are unreliable, so say so.
2. Fix the lookback window, the period before conversion in which touches count. Match it to the sales cycle.
3. Run at least three models. Default set when nobody specifies one: last touch, first touch and position based, plus time decay when timestamps are reliable. State the set in the report.
4. Rank channels under each model. Channels that rank high across models are the reliable performers. A channel high in only one model is probably favored by that model's bias.
5. Read divergences with the table below.
6. Report the model, the window and the data gaps next to every attributed number.

## The models

| Model | Credit rule | Good for | Bias |
|---|---|---|---|
| First touch | All credit to the first touch | Seeing which channels bring new people in | Ignores nurture and closing |
| Last touch | All credit to the last touch before conversion | Seeing what closes, short cycles | Ignores awareness. The default in many tools, so awareness looks worse than it is. |
| Linear | Equal share to every touch | Long cycles, a first multi-touch view | Treats a passing view like a demo |
| Time decay | More credit to touches nearer the conversion | Short to medium cycles, promotions, e-commerce | Undervalues the touch that started it |
| Position based (U-shaped) | 40 percent first, 40 percent last, 20 percent shared across the middle. One touch gets all, two touches get half each. | Full funnel programs, many business-to-business teams | The 40, 20, 40 split is a convention. Some use 30, 40, 30. |
| Data-driven | An algorithm assigns credit from converting and non-converting paths | The most faithful view when volume is high | Needs large conversion volume, and it is a black box |

Time decay formula. Each touch gets a weight of e to the power of minus lambda times the days before conversion, where lambda is ln 2 divided by the half-life in days. A touch one half-life before conversion gets half the weight of a touch at conversion. Normalize the weights to sum to 1, then multiply by revenue.

Half-life by sales cycle, as starting points to tune.

| Cycle | Half-life |
|---|---|
| 1 to 3 days, impulse purchase | 1 to 2 days |
| 1 to 2 weeks, considered purchase | 5 to 7 days |
| 1 to 3 months, business purchase | 14 to 21 days |
| 3 to 6 months, enterprise | 30 to 45 days |
| 6 to 12 months, complex enterprise | 60 to 90 days |

## Code

Credit for one journey under each model. Tested with Python 3.12, standard library only.

```python
from math import exp, log
from datetime import datetime
from collections import defaultdict

def credit(touches, revenue, model, conv_time=None, half_life_days=7.0):
    """touches: list of (channel, iso_timestamp) in time order."""
    n = len(touches)
    if model == "first":
        w = [1.0] + [0.0] * (n - 1)
    elif model == "last":
        w = [0.0] * (n - 1) + [1.0]
    elif model == "linear":
        w = [1.0 / n] * n
    elif model == "position":
        if n == 1:
            w = [1.0]
        elif n == 2:
            w = [0.5, 0.5]
        else:
            w = [0.2 / (n - 2)] * n
            w[0], w[-1] = 0.4, 0.4
    elif model == "time_decay":
        end = datetime.fromisoformat(conv_time or touches[-1][1])
        lam = log(2) / half_life_days
        raw = [exp(-lam * (end - datetime.fromisoformat(t)).total_seconds() / 86400) for _, t in touches]
        w = [r / sum(raw) for r in raw]
    out = defaultdict(float)
    for (channel, _), wi in zip(touches, w):
        out[channel] += revenue * wi
    return dict(out)

journey = [("organic_search", "2025-10-01T10:00:00"),
           ("email", "2025-10-05T14:30:00"),
           ("paid_search", "2025-10-08T09:15:00")]
for m in ["first", "last", "linear", "position", "time_decay"]:
    print(m, {k: round(v, 2) for k, v in credit(journey, 500.0, m).items()})
```

Output for a 500 conversion. First touch gives organic search 500. Last touch gives paid search 500. Linear gives 166.67 each. Position based gives 200, 100, 200. Time decay with a 7 day half-life gives 110.92, 167.92 and 221.16. Sum credit per channel across all converted journeys for the report.

## Reading divergent results

| Pattern | Meaning | What to do |
|---|---|---|
| High in first touch, low in last touch | Brings people in, does not close | Keep it and pair it with closing channels |
| Low in first touch, high in last touch | Closes, but does not find new people | Make sure awareness channels keep feeding it |
| High in linear, low in first and last | A nurturing role in the middle | Cutting it may break journeys without an obvious drop at first |
| High in every model | Reliable performer | Safe to invest, check saturation first |

## Choosing a model

- No model in place. Start with last touch because it is simple and actionable, and put first touch next to it to see awareness against closing.
- Most business-to-business teams. Position based is a reasonable middle ground.
- Short cycles and promotions. Time decay with a half-life matched to the cycle.
- High conversion volume. Data-driven, if the tool offers it, with the simple models alongside for a sanity check.
- Always. Use attribution to compare direction, not as exact truth. Any model beats none, and several beat one.

## Platforms against the CRM

- Each ad platform credits itself, with its own window and definitions, and often counts view-through conversions. Their totals summed across platforms will exceed real conversions.
- The CRM records leads it actually received and their source. It undercounts when source capture is missing.
- When they disagree, report both, name the gap ("the platform reports 60 conversions, the CRM received 41 leads from it"), say which you used and why. The CRM figure is usually the one the team worked.
- Different default windows explain much of the gap. For example, one major social ad platform defaults to 7 day click and 1 day view (vendor setting, check current docs).
- Self-reported attribution ("how did you hear about us") is useful color, especially for word of mouth and podcasts that tracking misses, but unreliable as a count.

## Pitfalls

- Optimizing one channel alone on single-touch data.
- Cutting awareness spend because it looks poor in last touch.
- Ignoring journeys that did not convert. Channels present in many lost journeys tell you something too.
- Reading credit as cause. Attribution shows which touches sat on converting paths, not what made people buy. A holdout test or geographic split test measures true lift.
- Cross-device and cross-browser gaps, ad blockers, consent refusals and privacy rules mean journey data is always incomplete.
- Inventing attribution when source data is missing. Report the gap and the fix instead.
- Mixing currencies across journeys. Convert first.

## Cases to cover

- Journeys with one touch. Every model agrees, so say how many journeys were single-touch.
- Touches after the conversion. Drop them.
- Duplicate touches from double-firing tags. Deduplicate first, see [tracking-debugging.md](tracking-debugging.md).
- Direct traffic as the last touch for returning visitors. Many tools skip direct when an earlier campaign exists, so check the tool's rule before comparing.
- Revenue missing on some converted journeys. Report conversion counts and revenue separately.

## Check

- At least three models compared, with the window and model named on every attributed number.
- Journey count stated, with a warning below about 100 conversions.
- Platform and CRM numbers both shown where they differ.
- No revenue assigned by guess.

## Related

- [campaign-performance-report.md](campaign-performance-report.md) shares "channel credit". Where the attribution view goes in the report.
- [campaign-metrics-and-benchmarks.md](campaign-metrics-and-benchmarks.md) shares "conversion". Metric definitions per channel.
- [event-tracking-plan.md](event-tracking-plan.md) shares "utm" and "attribution window". Capturing source data correctly.
- [tracking-debugging.md](tracking-debugging.md) shares "conversions not matching". Why tools disagree.
- [modeling-and-causal-inference.md](modeling-and-causal-inference.md) shares "causal". Measuring true lift without attribution.
- [growth-pulse.md](growth-pulse.md) shares "invented attribution". The owner-facing rule.
