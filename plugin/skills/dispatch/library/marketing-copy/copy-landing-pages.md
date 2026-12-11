# Landing pages that convert

The landing page method from intake to delivery. Intake questions, copy extraction, the first screen, hero patterns, proof and trust placement, honest urgency, forms, mobile and what to test first.

Keywords: landing page, lp, campaign page, lead gen page, squeeze page, sales page, one-pager, hero section, above the fold, first screen, social proof placement, trust signals, logo bar, urgency, conversion rate, landing page test, 랜딩페이지, 랜딩 페이지, 히어로, 첫 화면, 전환율, 신뢰 요소, 사회적 증거

## Two kinds of landing page

Decide which one you are making, since they optimize for different things.

| Kind | Goal | Typical use | Measured by |
|---|---|---|---|
| Conversion page | Get one action (trial, demo, lead, purchase) | Ad and email traffic, lead capture, test variants | Conversion rate on the one action |
| Showcase one-pager | Impress, explain a launch, carry the brand | Launch pages, product showcases, brand sites where the page is the experience | Time on page, shares, press and investor reactions, then sign-ups |

Default to a conversion page unless the brief says the page is the experience. Both still need one clear button. Build details for both are in [copy-landing-build.md](copy-landing-build.md).

## Intake

Ask these in order, one at a time in a live session. In a headless run, take the defaults, state them in your notes, and go on.

1. **Product and pitch.** The name plus one or two sentences on what it does and who it is for. Everything else comes from this. "A productivity app" produces boilerplate. "Written standups for remote engineering teams who are tired of daily video calls" produces a page that can convert. If the answer is only a name, push back once ("What does it do, and who is it for?"). If it is still vague, deliver with a clear note that the positioning is generic and the page will not stand out.
2. **Audience register.** Pick one. Technical buyers (engineers, operations, security) want specifics and proof of how. Business buyers (managers, executives) want outcomes, risk and cost. Consumers want benefits and ease. Internal audiences (staff, partners) can skip most persuasion. Default to the audience the pitch implies.
3. **Brand overrides.** Colors, fonts and voice rules, or "use the default". Details in [copy-landing-build.md](copy-landing-build.md#brand-palette).
4. **Tone.** Pick one. Professional (confident, restrained, B2B friendly). Playful (warm, light, some humor). Authoritative (expert, data first, trust building). Minimal (terse, design led, little copy). Default to professional for technical and business audiences, playful for consumers, minimal for design-led products.

Also collect, from the brief or the hub card's intake: the traffic source and what the visitor saw before, the offer and its exact terms, pricing tiers if any, the main objections, and the proof you have. A structured brief can look like this.

```
Product: [name]
Pitch: [one or two sentences, what it does and for whom]
Audience: technical | business | consumer | internal
Pain in their words: [quote from a review, ticket or call]
Key outcome: [the main result]
Proof: [numbers with source, quotes with permission, logos allowed]
Offer and terms: [trial length, card needed or not, guarantee]
Pricing tiers: [names and prices, or none]
Traffic source: [ad, email, post, and the promise it made]
Tone: professional | playful | authoritative | minimal
Framework: PAS | AIDA | BAB | 4Ps (see copy-frameworks.md)
```

Stop asking after these. Do not stall the build on more questions.

## Extract the copy from the pitch

From the pitch, the audience and the tone, draft:

- **Hero headline.** The sharp version of what it does for whom. About 8 to 12 words.
- **Hero subhead.** Who it is for plus the payoff, in one or two sentences.
- **Benefits.** Three to six, four by default. More than six stops being scannable.
- **Button text.** Verb plus what they get, in the chosen tone.
- **Closing section.** A short closing headline and one or two sentences that lead into the final button.

When the input is thin, write from the product's real facts and the audience register, and mark every inferred claim. In page source, an HTML comment such as `<!-- inferred: pricing not confirmed -->` works. In delivered copy, use `[missing: ...]`. Never invent proof, numbers or customers to fill space.

## The first screen

Within about five seconds the first screen must do five jobs:

1. Say what you do, in a clear headline free of jargon.
2. Show who it is for.
3. Show the main benefit or outcome.
4. Offer the next step, with a visible button.
5. Give one reason to trust you (a logo bar, a metric, a badge, a short quote).

Checklist:

- [ ] The headline states the main benefit, usually in ten words or fewer.
- [ ] The subhead adds specifics or answers the top objection.
- [ ] The image or video shows the product in use, not a stock photo.
- [ ] The button is visible without scrolling, including on a phone about 375 pixels wide.
- [ ] At least one trust element is present.
- [ ] Nothing is ambiguous or insider jargon.
- [ ] The visual hierarchy puts the headline and the button first.
- [ ] The headline matches the ad or email that sent the visitor.

## Hero patterns

Pick by product and by how skeptical the category is.

| Pattern | Best for | Shape | Watch for |
|---|---|---|---|
| Copy left, product right | Software with a strong interface | Headline, subhead and button on the left (about 60%), screenshot on the right (about 40%) | The default strong performer. The screenshot is proof, so make it real |
| Centered copy over a background | Brand-led products, consumer apps | Centered headline, subhead and button over an image or gradient | Text contrast against the background |
| Video hero | Complex products that need a demonstration | Short headline, a 60 to 90 second video, button below | Always show a thumbnail. Autoplay with sound usually hurts |
| Interactive demo | Developer tools, data products, design tools | Minimal copy plus a working product sample | Keep it to one "aha" workflow |
| Problem then solution | Pain-driven products | Headline names the pain, subhead states the outcome, button right away | The pain must be one they say, not one you guess |
| Outcome first | Products with a measurable result | Headline leads with the result, subhead says who it is for | The number needs a source |
| Authority | Skeptical categories | Headline plus a trust element (logos, a quote, a proof metric) in the hero | The authority must be real and allowed |

## Proof and where it goes

- **Logo bar.** Right under the hero. Five to seven logos, enough for trust without clutter. Label it "Used by teams at" or similar. Mix recognizable names with logos from the visitor's own industry. Only logos you have permission to show.
- **Testimonial cards.** After the feature or benefit sections. Photo, name, title, company and a specific quote with a measurable outcome ("saves us about ten hours a week"). Two or three in a row, a carousel for more. Three to six across segments on a long page.
- **Case study callouts.** Mid-page, before pricing. A logo, one headline metric and a "Read the story" link, such as "A regional clinic group cut no-shows by 30%" when that is the customer's real result.
- **Proof numbers.** Near the button or in a trust section. A large number plus a descriptor ("18,000 shops", "4.7 out of 5 from 1,200 reviews"). Pick the three or four strongest true metrics.

## Trust signals

- **Security.** Certifications you actually hold (SOC 2, ISO 27001), GDPR or other privacy compliance statements that legal approved, secure checkout. Place them near forms and payment.
- **Guarantees.** A money-back guarantee with its exact timeframe, a free trial with no card if true, an uptime commitment that is in the contract.
- **Recognition.** Awards, analyst recognition, review site badges, press logos. Only current ones you can cite.
- **Live activity.** "Forty people signed up today" or a recent activity feed, only from real, live data. A made-up counter is fake social proof.

## Urgency

Urgency is honest only when something real changes at a known time.

Acceptable:

- Limited-time pricing with a real end date that you honor.
- Early adopter benefits (extra features, a lower price) that really end.
- Cohort enrollment with a real capacity limit.

Never:

- Countdown timers that reset on reload.
- False scarcity ("only 3 left" when stock is unlimited).
- Pressure tactics that erode trust. Several of these are also regulated as dark patterns or deceptive practices in many markets, so check current rules.

Offer design, guarantees and scarcity are covered in [offers-scarcity-urgency.md](offers-scarcity-urgency.md).

## Pricing on a landing page

- Three tiers (good, better, best) suit products with clear feature tiers. Highlight the recommended plan, show the annual discount, put a comparison matrix below.
- Two tiers (free and paid, or starter and pro) suit product-led products with a clear upgrade trigger. Less to decide.
- "Contact sales" in place of a price suits high-value enterprise deals. List the enterprise features (single sign-on, SLA, dedicated support) and offer "Talk to sales", not only a form.
- Common tactics include an anchor plan, monthly prices with an annual toggle, the annual saving shown as a percentage, and prices ending in 9. Whether they help depends on the market, so see [pricing-page.md](pricing-page.md).
- Put a guarantee and a testimonial near the pricing buttons. A pricing block without trust signals is a common leak.

## Forms

- Ask for the minimum. Every extra field adds friction. A frequently quoted rule says each field costs about 10% of conversions. That figure is unverified and varies a lot, so test it. Start with email only and collect the rest later (progressive profiling).
- One column.
- Smart defaults where allowed, such as country from the visitor's location or company from the email domain. Pre-select the most popular plan.
- Validate a field when the visitor leaves it, not only on submit. Show a success state and plain, helpful error messages.
- For long forms, two or three steps with a progress indicator. Easiest questions first. Let people save progress on complex forms.
- Full method in [cro-forms.md](cro-forms.md).

## Mobile first

- The most compelling content and the button come first. No scrolling to find the button.
- Buttons sit where a thumb reaches (lower part of the screen) and are large enough to tap. See the tap target notes in [copy-headlines-and-ctas.md](copy-headlines-and-ctas.md#design-notes-for-whoever-builds-it).
- Space interactive elements apart.
- Fold secondary detail into accordions.
- A sticky button bar on scroll.
- Fast on a slow connection. Lazy-load images below the first screen and keep scripts light. Performance targets are in [copy-landing-build.md](copy-landing-build.md#performance).

## What to test first

Order by expected impact and effort. A typical priority list:

| Priority | Element | Expected impact | Effort |
|---|---|---|---|
| 1 | Headline | High | Low |
| 2 | Button text and color | High | Low |
| 3 | Hero image or video | High | Medium |
| 4 | Where social proof sits | Medium | Low |
| 5 | Fewer form fields | Medium | Low |
| 6 | Pricing presentation | Medium | Medium |
| 7 | Page length | Medium | High |
| 8 | Which testimonials | Low | Low |
| 9 | Color scheme | Low | Medium |
| 10 | Fonts | Low | Low |

Test rules:

- Change one thing per test so you know what caused the result.
- Run long enough to cover full weekly cycles, usually at least two weeks. Rules of thumb such as "1,000 visitors per variant" are too crude. Compute the sample size from your baseline rate and the smallest lift you care about, see [measure-sample-size.md](measure-sample-size.md).
- Decide the significance threshold before you start (95% is the common default) and do not stop early on a good-looking day.
- Write down every result, including losers.
- The winner becomes the new control for the next test.

Full method in [measure-ab-testing.md](measure-ab-testing.md).

## Common pitfalls

- The headline does not match the ad, so the visitor thinks they landed in the wrong place.
- Vague button text. "Get started" beats "Learn more", and "Start free trial" beats "Sign up".
- A pricing block with no guarantee or testimonial nearby.
- No button on the first screen on mobile.
- More than six benefits in a grid.
- Proof that is far from the claim it supports.
- Inferred or placeholder content shipped without being marked.

## What to deliver

1. The copy by section, in page order, ready to paste or to hand to the builder.
2. The intake answers you used, with any defaults you chose stated in one line each.
3. Headline and button alternatives with rationale, and your pick.
4. Every inferred or missing item, marked.
5. A short test plan with the first one or two tests from the priority table.
6. If you also build the page, the build notes from [copy-landing-build.md](copy-landing-build.md).

## Related

- [copy-landing-build.md](copy-landing-build.md), landing page build, section variants, styles, palette, motion and performance
- [copy-page-types.md](copy-page-types.md), page template, section library and templates for other page types
- [copy-frameworks.md](copy-frameworks.md), pas, which persuasion order the page follows
- [copy-headlines-and-ctas.md](copy-headlines-and-ctas.md), hero headline, headline and button wording
- [cro-page.md](cro-page.md), conversion rate, auditing an existing page for conversion
- [cro-forms.md](cro-forms.md), form fields, form design in depth
- [measure-ab-testing.md](measure-ab-testing.md), landing page test, running the tests in the priority table
- [offers-scarcity-urgency.md](offers-scarcity-urgency.md), urgency, honest deadlines and scarcity
