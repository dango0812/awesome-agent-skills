# Page conversion review

Diagnose why a marketing page is not converting and what to change first, working through seven dimensions in order of impact (value proposition, headline, calls to action, visual hierarchy, proof, objections, friction), with page-type rules, a mechanical pre-scan and a fixed output shape.

Keywords: cro, conversion rate optimization, landing page conversion, page audit, value proposition, call to action, trust signals, friction, pricing page, homepage conversion, quick wins, 전환율 최적화, 랜딩페이지 전환, 페이지 진단, 가치 제안, 신뢰 요소, 마찰 요소, 전환 개선

Related pages: forms in [cro-forms.md](cro-forms.md), signup in [cro-signup.md](cro-signup.md), activation in [cro-onboarding.md](cro-onboarding.md), popups in [cro-popups.md](cro-popups.md), test ideas in [cro-experiments.md](cro-experiments.md), and running the test in [measure-ab-testing.md](measure-ab-testing.md). A full copy rebuild belongs to [copy-landing-pages.md](copy-landing-pages.md).

## First identify

Read the context file ([positioning-context-doc.md](positioning-context-doc.md)), then name the page type (home, landing, pricing, feature, article, about), the single primary conversion (signup, demo, purchase, subscribe, download, contact sales) and where traffic comes from (organic, paid, email, social). Ask for the current rate and goal, the flow after this page, any research, heatmaps or recordings, and what has already been tried.

Headless default: if only a page address is given, assume the goal is the most prominent button's action and traffic is mixed, and state both assumptions.

## A quick mechanical scan first

Before the judgment pass, count what is there: how many calls to action and whether one is visible without scrolling, how many form fields and which are required, how much proof (logos, testimonials, ratings, numbers), trust elements (security, guarantees, policies) and page weight or load time. The counts anchor the review and seed the quick wins. Do this by reading the page or its markup; no tool is required.

## The seven dimensions, in order of impact

1. Value proposition clarity. Can a visitor tell what this is and why they should care within about five seconds? Is the main benefit clear, specific, differentiated and in the customer's words? Common failures are features instead of benefits, vagueness or cleverness at the expense of clarity, and trying to say everything ([positioning-messaging.md](positioning-messaging.md)).
2. Headline. Does it carry the core value, specifically, and match the message of the traffic source? Strong patterns are an outcome without a pain ("get x without y"), concrete numbers or timeframes, and proof ("join 10,000 teams who").
3. Calls to action. One clear primary action visible without scrolling, button text that says what you get ("start free trial", "get my report", "see pricing") rather than "submit", "sign up" or "learn more", a sensible primary and secondary hierarchy, and repetition at decision points ([copy-headlines-and-ctas.md](copy-headlines-and-ctas.md)).
4. Visual hierarchy. A scanner gets the main message, the important elements stand out, there is enough white space, and images support rather than distract.
5. Proof. Recognizable customer logos, specific attributed testimonials with photos, case snippets with real numbers, review scores and counts, security badges where relevant, placed near calls to action and after benefit claims.
6. Objections. Price and value, "will this work for me", implementation effort, "what if it fails", answered through questions and answers, guarantees, comparisons and a clear description of the process.
7. Friction. Too many fields, unclear next steps, confusing navigation, information required that should not be, mobile problems and slow loading.

## Page-type rules

- Home. Clear positioning for cold visitors, a quick path to the most common conversion, and room for both ready buyers and researchers.
- Landing. Message match with the traffic source, a single call to action with navigation removed where possible, and the complete argument on one page.
- Pricing. A clear plan comparison, a recommended plan, and help with "which plan is right for me" ([pricing-page.md](pricing-page.md)).
- Feature. Feature tied to benefit, use cases and examples, a clear path to try or buy.
- Article. Calls to action matching the topic, placed inline at natural stopping points ([cro-lead-magnets.md](cro-lead-magnets.md)).

When a lead form's next step depends on enrichment, preserve every valid submission, limit how long you wait for the lookup, and give a useful fallback when qualification is unknown ([revops-routing.md](revops-routing.md)).

## Output shape

Open with the scan counts, then four sections, never a flat list.

1. Quick wins, at most about five easy changes to make now, each with expected impact.
2. High-impact changes, bigger work worth prioritizing, each with rationale, effort and a success measure.
3. Test ideas, hypotheses worth testing rather than assuming, each with variant, measure and priority.
4. Copy alternatives, two or three options for the headline, subhead and main button, with the reasoning for each.

Tie every recommendation to the dimension it addresses, apply the page-type rules explicitly, and say what to fix outright versus what to test; testing is not a substitute for obvious fixes. Account for traffic source and audience before prescribing layout.

Raise a page review without being asked when someone says a page is not converting or bounces, when a new marketing page is being built, when ads point at a page (check message match and single action), when pricing or packaging is discussed, and when test results come back and the next round of hypotheses is needed.

## Related

- [cro-experiments.md](cro-experiments.md), cro, test ideas by page type.
- [cro-forms.md](cro-forms.md), friction, lead and contact form fixes.
- [copy-landing-pages.md](copy-landing-pages.md), landing page conversion, writing the page.
- [measure-ab-testing.md](measure-ab-testing.md), quick wins, testing what is uncertain.
- [psychology-principles.md](psychology-principles.md), trust signals, the behavior behind the fixes.
