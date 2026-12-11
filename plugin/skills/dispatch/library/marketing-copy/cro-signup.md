# Signup and trial start flows

Raise completion of signup, registration, trial and waitlist flows up to the moment an account exists, covering which fields to keep, value before commitment, single sign-on, passwords, single versus multi-step, trust, errors, mobile, the post-submit state, verification, flow patterns, measurement and experiments.

Keywords: signup flow, registration, free trial signup, account creation, sign up form, social login, sso, password ux, email verification, magic link, credit card required, waitlist, signup drop off, 회원가입 흐름, 가입 전환, 무료 체험 가입, 소셜 로그인, 이메일 인증, 가입 이탈, 대기자 명단

What happens after the account exists belongs to [cro-onboarding.md](cro-onboarding.md); lead forms that create no account belong to [cro-forms.md](cro-forms.md).

## First understand

The flow type (free trial, freemium, paid account, waitlist; business or consumer), the current state (steps, required fields, completion rate, where people drop) and the constraints (what data is truly needed at signup, compliance, what happens immediately after). Ask whether field-level analytics exist.

Find the worst step by counting users at each stage (landing, form start, form complete, verification, done) and computing the drop between each pair; start the audit at the biggest drop and quote it as the impact. For example 1,000 landing, 600 starting, 420 completing, 300 verifying gives drops of 40, 30 and about 29 percent, so the landing to start step leads.

Headless default: assume email plus password or single sign-on as the only required inputs and defer everything else, stating that assumption.

## Principles

1. Minimize required fields. Ask of each whether you need it before they can use the product, whether you can collect it later by progressive profiling, and whether you can infer it. Essential is email (or phone) and password; name is often needed; company, role, team size, phone and address are usually deferrable.
2. Show value before asking for commitment. What can people see or get before signing up? Can they try the product first? Reverse the order where you can.
3. Reduce perceived effort with progress for multi-step flows, grouped fields, smart defaults and prefilled values.
4. Remove uncertainty. Set expectations ("takes 30 seconds"), show what happens after signup, and avoid surprise requirements or steps.

## Field by field

- Email. One field without a confirmation copy, format validation, typo suggestions for common domains, clear errors.
- Password. A show-password toggle, requirements shown up front and updated live rather than after failure, paste allowed, a strength meter instead of rigid rules, and passwordless options considered.
- Name. Full name versus first and last is worth testing; require it only if used immediately.
- Single sign-on. Place it prominently, since it often converts better than email. Offer the options your audience uses (consumers often Google, Apple and Facebook; businesses Google, Microsoft and company sign-on), visually separate from the email form, and consider making it primary.
- Phone. Defer unless essential (text verification, calling leads); if required, say why, with country handling and formatting.
- Company. Defer, auto-suggest, or infer from the email domain.
- Use case or role. Defer to onboarding where possible; if needed now, one question with progressive disclosure.

## Single or multi-step

Single step fits three or fewer fields, simple consumer products and high-intent visitors from ads or a waitlist. Multi-step fits more than three or four fields, complex business products that need segmentation, and different kinds of information. Show progress, lead with easy questions and put harder ones after commitment, make each step feel like seconds, allow going back, and save progress. A progressive pattern runs email only, then password and name, then optional customization.

## Trust, errors and microcopy

Near the form say "no credit card required" if true, "free forever" or the trial length, a privacy line, security badges where relevant and a testimonial. Validate inline, give specific errors with a recovery path ("this email is already registered, sign in or reset your password"), never clear the form, and focus the problem field. Keep labels visible and use placeholders only for examples; add help text only when needed, close to the field.

## Mobile

Touch targets of at least 44 pixels, the right keyboard types, autofill, less typing through single sign-on and prefill, a single column, a sticky button, and testing on real devices. Treat mobile as its own section of every audit.

## After submit

Confirm clearly and give the immediate next step. If email verification is required, explain what to do, offer an easy resend, a spam folder reminder and a way to fix a mistyped address. Consider delaying verification until it is needed, offering a magic link instead of a password, letting people explore while unverified, and re-engaging stalled verifications.

If a signup needs enriched company data for a sales-assisted handoff, keep account creation separate from enrichment. A lookup timeout or ambiguous company match must never silently reject a signup ([revops-routing.md](revops-routing.md)).

## Common patterns

- Business software trial: email and password or Google sign-on, then name and company with optional role, then onboarding.
- Consumer app: Google or Apple sign-on or email, then straight into the product, with the profile completed later.
- Waitlist: email only, an optional role or use case question, then confirmation.
- Shop account: guest checkout by default, account creation offered after purchase, or one-click social sign-on.

## Measurement

Track each field interaction (focus, leave, error), step progression, the single sign-on versus email ratio and time between steps. Report start rate, completion rate, field drop-off, time to complete, error rate by field and completion by device. Do not test the flow before field-level drop-off is instrumented ([tracking-conversion-setup.md](tracking-conversion-setup.md)).

## Output

Audit findings as issue, impact, fix and priority for each step and field. Recommended changes in three groups: same-day quick wins, week-sized high-impact changes, and test hypotheses for the top three to five. If a redesign is requested, give the field set with rationale by step, the flow outline with copy for labels, placeholders, buttons and errors per screen, layout suggestions, and a decision table of which sign-in methods to offer and where. Justify every removed field against "do we need this before they can use the product", always consider single sign-on, and always cover the post-submit experience.

Raise a signup review unasked when users sign up but do not activate (the post-submit step may be broken), when trial-to-paid conversion is low (the flow may set wrong expectations or attract the wrong users), when a new trial or freemium flow is being built, and when mobile signup drop-off is high. If the real problem is converting free users to paid, go to [cro-paywalls.md](cro-paywalls.md).

## Experiments

- Layout. Single versus multi-step, progress bar or not, one or two columns, embedded versus a separate page.
- Fields. Email and password only; phone in or out; one name field or two; company in or out; required versus optional balance.
- Sign-in. Adding company and social sign-on options, sign-on versus email prominence, which options resonate, sign-on only versus both.
- Visuals. Button prominence, plain background versus product visuals, card versus minimal container, mobile layout.
- Copy. The headline above the form; "create account" versus "start free trial" versus "get started"; trial length in the button; value emphasis; label detail; error tone; password rules shown up front.
- Trust. Proof beside the form, security badges, "no card required", a privacy line.
- Trial and commitment. Card required or not; 7, 14 or 30-day trials; freemium versus trial; limited versus full access ([pricing-strategy.md](pricing-strategy.md)).
- Friction. Verification required, delayed or removed; the effect of a bot check; a terms checkbox versus implied acceptance; phone verification only for high-value accounts.
- After submit. Clear next steps, instant access versus confirmation first, a welcome personalized from signup data, automatic login.

## Related

- [cro-onboarding.md](cro-onboarding.md), signup flow, what happens after the account exists.
- [cro-forms.md](cro-forms.md), sign up form, shared form rules.
- [cro-paywalls.md](cro-paywalls.md), free trial signup, converting free users to paid.
- [cro-page.md](cro-page.md), signup drop off, the page that leads here.
- [measure-ab-testing.md](measure-ab-testing.md), credit card required, testing flow changes.
