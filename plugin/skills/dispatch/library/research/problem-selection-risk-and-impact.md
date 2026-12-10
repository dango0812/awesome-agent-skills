# Research risk and impact assessment

How to list and score every assumption a research project rests on, move the riskiest tests early, and decide by which yardstick the project's impact should be judged.

Keywords: research risk, risk assessment, assumption analysis, riskiest assumption, go no-go experiment, de-risk, multiple miracles, impact assessment, optimization function, basic science impact, technology impact, generality, success criteria, evaluation criteria, research value, 연구 위험, 위험 평가, 가정 분석, 핵심 가정, 성패 판단 실험, 임팩트 평가, 성공 기준, 연구 가치

## Part 1. Risk, the likelihood axis

The aim is not zero risk. Risk-free projects tend to be incremental. The aim is to name the risk, quantify it, and chip away at it early. People naturally stay in safe local work and put off the existential test. A high-risk assumption that will not read out for two years is a problem. A project that needs several miracles should be refined or dropped.

### List every assumption

Gather the project summary, its expected length, the person's role, what keeps them up at night, and the scariest assumption. Then list every assumption from start to finish, in two types.

- Facts about the world. Things that are or are not true and will not change during the project. New cell types exist. A gene regulates the process. Two proteins interact. A pathway works in this organism. The effect is big enough to detect.
- Technical capability. Whether methods can do what is needed. These can improve during the project. A cell type can be isolated. Sequencing gives good data. The assay has enough throughput. The analysis can separate signal from noise. Editing works in this system.

Prompts. What must be true about the world? What must the technology do? What is built into the design? Can the analysis deliver? If it all works, can the findings be validated? Will they be interpretable and meaningful?

### Score each one

Risk level.

| Score | Meaning | Confidence it holds |
|---|---|---|
| 1 | Very likely | above 90 percent |
| 2 | Likely | 70 to 90 percent |
| 3 | Uncertain | 40 to 70 percent |
| 4 | Unlikely | 10 to 40 percent |
| 5 | Very unlikely | below 10 percent |

Time to test, in months. How long before you will know.

Rules. Be brutally honest and try to prove yourself wrong. Keep the two types apart. Note which technical assumptions may improve. Note which assumptions depend on earlier ones.

### Read the profile

Red flags.
- Late high risk. A risk 4 or 5 assumption that reads out after more than 18 months.
- Multiple miracles. More than two or three assumptions at risk 4 or 5.
- A dependency chain of high-risk assumptions stacked in sequence.
- The ostrich pattern. Starting with low-risk work while putting off the high-risk test.

Green lights.
- The riskiest assumption is testable within six months.
- Several outcomes count as success.
- If one assumption fails, another provides a path.
- High-risk tests are spread across the timeline, not piled at the end.

Thresholds. The source material puts the reframe line in several places (more than two, or more than three, high-risk assumptions, and a risk 5 assumption two or three years out). This file uses one rule. More than two high-risk assumptions is a warning, more than three means reframe, and any risk 5 assumption more than two years out means reframe or pick another project. The stricter line was kept because reframing early is cheap.

### Mitigate

For each risk 4 or 5 assumption.

1. Move the test earlier. A quicker, cruder test that answers most of the question. Use existing markers as a proxy, try a simpler model system first, or use computational prediction to raise confidence.
2. Test several candidates. Ten kinases instead of one, a library of engineered organisms instead of one, three related targets instead of one.
3. Reframe the question. Keep the impact while dropping a critical assumption. Characterize known but poorly understood cell types instead of discovering new ones.
4. Change the system. A system with similar scientific value and lower technical risk, such as liver instead of intestine for easier genetic manipulation.
5. Add a complementary approach. Spatial data alongside single-cell sequencing gives context and an earlier validation point.

Worked case. A single-cell project to find new gut hormone-producing cell types had two risk 5 assumptions at 24 and 30 months (validating new types, and a knockout phenotype). Reframing to known cell types brought the first to risk 3, moving to liver shortened validation to about 18 months, and adding spatial data gave a checkpoint at about 16 months. Another case. A bacterial therapy for kidney disease depended on finding which toxins matter (risk 4, unclear timeline). Focusing on known lead toxins, testing several in parallel, and making the toxin's identity itself a result created several paths to success.

### Design go or no-go experiments

For the three riskiest assumptions, write the question, the most direct experiment even if crude, the result that means go, the result that means pivot or stop, the timeline and the resources. Go straight to the decisive test. The risk points do not go away by starting with the easy work.

Calibrate with the literature. Precedents (lower technical risk), what is known about the system, real-world benchmarks for the methods, and successes on related problems.

### Decide

- De-risk the plan. Reorder experiments, add complementary approaches, test several candidates.
- Reframe. Adjust scope, system or approach while keeping impact.
- Pick another project. Sometimes the honest answer is too many miracles, and knowing that before investing years is valuable.

Risk assessment document, two pages.
- Page 1. A table of assumption, type, risk 1 to 5, months to test and the reason for the score. Then totals (assumptions, high-risk ones, late high-risk ones), the critical path of dependent assumptions, and an overall green, yellow or red with the reason.
- Page 2. For each of the top three, the assumption, its risk and timing, why the risk exists, the mitigation, and the go or no-go experiment with its success criterion, timeline and plan if it fails. Then a revised timeline in six-month blocks, contingency plans, the several paths to success, and decision points by month.

Being candid about risk makes a pitch more convincing, not less.

## Part 2. Impact, the value axis

Value is in the eye of a belief system, so the yardstick must be stated and led with. Many conflicts between trainee and advisor, or author and referee, come from judging a project by the wrong yardstick. The default fate of a discovery is irrelevance, of a technology is non-use, and of a company is death. Beating the default needs a high score on at least one axis.

### Categorize

Ask three questions. The primary goal (understand how something works, enable new experiments or capabilities, solve a practical problem, or something else). What success looks like in three to five years. Who cares if it succeeds (the subfield, the wider science community, practitioners, industry, the public).

### Pick the yardstick

| Project type | Axis 1 | Axis 2 |
|---|---|---|
| Basic science | How much did we learn? | How general or fundamental is the object of study? |
| Technology | How widely will it be used? | How critical is it where it is used? |
| Invention or application | How much good does it do? | For how many people? |

A high score on either axis is enough. Both is landmark work and rare.

Examples.
- Basic science, high generality and medium learning. A ribosome quality-control mechanism matters because translation is universal.
- Basic science, medium generality and high learning. Elegant mapping of an unusual genome rearrangement in one organism scores on what was learned, and may yield tools.
- Both high. RNA interference, biomolecular condensates.
- Technology, wide use and modest criticality. `BLAST`, used in countless projects but rarely the decisive tool.
- Technology, narrow use and high criticality. Cryo-electron tomography, too complex for most labs but irreplaceable when needed.
- Technology, both high. GFP, `CRISPR`, protein structure prediction, and quieter ones such as lentiviral delivery, cell sorting and massively parallel sequencing.
- Invention. A low-cost paper microscope reaching millions of students. An intervention for a neglected disease judged by quality-adjusted life years per dollar.

A tool that will be neither widely used nor critical anywhere is probably not worth building.

Custom yardsticks fit when standard ones miss the value. Access for children in low-income countries, life-years saved per $100, tons of CO2 equivalent avoided times cost-effectiveness, reduction in a disparity times people affected. To propose one, say why standard axes fall short, define the two axes, and score the project on them.

### Score and compare

State the type and the axes, score each axis low, medium or high with evidence and benchmarks, and check that at least one axis is medium-high. If both are low or medium, go back to ideation. Then compare with two alternatives in a table of type, axis scores and overall view, and ask which is most impactful if all work, which has the best risk-adjusted impact, and whether there are good reasons (resources, expertise, timing) for not choosing the best.

### Avoid yardstick mismatch

- Basic science judged as technology ("how widely will it be used?"). Lead with what it updates about a fundamental process and how widely that process is conserved.
- Technology judged as basic science ("what did we learn?"). Lead with which experiments become possible and for how many labs.
- Either-or read as both-and. Say plainly that depth on one axis is the claim.
- Time horizon. Long-term fundamental work judged on immediate impact. State the horizon and give historical examples of similar timelines.

### Values and communication

Ask what drives the person (discovery, enabling others, solving problems, building), what would make them proud, how they want to be remembered, and whose approval matters. There are no wrong answers, but the project, the yardstick and the communication should line up.

Signal the yardstick early.
- Talks, within the first two slides. "The goal is to understand X in Y", or "we are building a technology that enables X for Y", or "this addresses X affecting N people".
- Papers. Basic science words such as reveals and shows. Technology words such as enables and makes it possible. Application words such as solves and improves.
- Grants. Name the yardstick in the broader impact section and score yourself with evidence.
- With an advisor or committee. "I want to make sure we agree on how this should be judged. I see it as X, scoring this on one axis and that on the other. Do you see it differently?"

Impact assessment document, two pages. Page 1 has the type and rationale, the two axes, the scores with evidence and benchmark papers, and the overall check (at least one axis strong, justified, aligned with values). Page 2 has value alignment, likely mismatches and how to prevent them, the communication plan for talks, papers, grants and mentors, a comparison table with benchmarks and alternatives, and three actions.

## Related

- [problem-selection-ideation.md](problem-selection-ideation.md) - research idea; generating ideas and the ideation document.
- [problem-selection-navigation.md](problem-selection-navigation.md) - research strategy; parameters, decision points, adversity and the full workflow.
- [grant-funding-search.md](grant-funding-search.md) - significance; turning the impact case into grant positioning.
- [clinical-study-design.md](clinical-study-design.md) - assumptions; the assumptions register in a clinical synopsis.
- [../brainstorm/idea-evaluation.md](../brainstorm/idea-evaluation.md) - riskiest assumption; assumption audits for product ideas.
- [../brainstorm/premise-challenge.md](../brainstorm/premise-challenge.md) - assumptions; testing premises before solving.
