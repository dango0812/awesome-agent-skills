# Design library components

How to make components in a design tool library match the coded components part for part and option for option, so designers and developers name, configure and review the same thing.

Keywords: component library, design library components, component api, component parity, variants, component options, slots, compound variants, component anatomy, design tool components, component documentation, component status, design and code parity, 컴포넌트 라이브러리, 피그마 컴포넌트, 컴포넌트 변형, 배리언트, 디자인 코드 일치, 컴포넌트 문서

## When to open this

- You are adding or changing a component in the design tool library and it already exists in code, or will.
- Designers and developers describe the same component with different option names or different defaults.
- A screen design uses a version of a component that code does not have.

Token tiers and keeping values in sync are in [design-library-method.md](design-library-method.md). The full list of states and the component API checklist for code are in [components-and-states.md](components-and-states.md). Implementing a finished design is in [design-to-code-and-handoff.md](design-to-code-and-handoff.md).

## One component, two homes

A button in the design tool and `Button` in code are two views of one contract. The contract is:

- the name
- the parts it is made of
- the options it takes and the values each option allows
- the default for each option
- the states it shows
- the tokens it reads
- its accessibility behavior

Decide which side leads for each component and write it in the component's documentation. Usually the coded component leads once it ships, because screens in production already depend on it. A new component can start in design, but it should reach code under the same names.

## Start from the anatomy

Before options, list the parts. A text field might have a container, a label, the input, a leading icon, a trailing action, helper text and an error message. Name the layers in the design tool after the same parts the code uses for slots, sub-components or CSS class names. When a developer inspects the design, the layer names should read like the markup.

Parts that some uses leave out, such as a leading icon, are optional parts, not separate components. Parts that repeat with their own states, such as the tabs in a tab list or the days in a calendar, usually deserve their own small component that the parent composes.

## Kinds of options

Each option a component exposes is one of a few kinds. Pick the kind by what the option changes.

- A choice from a fixed list, such as size (`sm`, `md`, `lg`) or tone (`neutral`, `danger`). In code this is a union type. In the design tool it is a variant the designer picks.
- An on or off switch, such as `fullWidth` or showing a counter. In code it is a boolean. In the design tool it is a toggle, often controlling whether a part is visible.
- Replaceable content, such as the icon in an icon slot or the body of a card. In code it is `children`, a named slot or a node prop. In the design tool it is a swappable nested component, limited to sensible choices such as the icon set.
- Text, such as a label or helper text. In code it is a string prop or children. In the design tool it is an editable text field on the component, so people do not edit the text layer directly.

Interaction states are different. Hover, focus, pressed and disabled are mostly CSS pseudo-classes and attributes in code (`:hover`, `:focus-visible`, `:active`, `disabled`, `aria-invalid`), not props a caller passes. The design tool still needs to show them, so they appear there as a state choice. Keep the state names the same as the code's and leave them out of the code's prop list unless the component really takes them as props.

Match the defaults too. If `<Button>` with no props renders as the medium neutral button, the component dropped into a design without changes should look the same.

## Keep the option count small

Options multiply. Three sizes, four tones and five states make sixty combinations to draw, review and keep in sync, and most of them are never used.

- Model only combinations that look different. If size and tone never interact, they are two independent options, not one long list.
- Split the component when an option changes its structure rather than its look. A button that becomes a link with an external icon may be two components that share tokens.
- Use replaceable content instead of a variant per item. One icon slot beats a variant for each icon.
- Push special cases into tokens. A tone is often just a different set of role tokens, which keeps the shape the same.

Code libraries handle the same problem with compound variants, a rule that applies only when two option values meet, such as an outline button in the danger tone. If the code uses that pattern, draw only the combinations it defines.

## Tokens inside a component

Every visual value in a component reads a token: fills, text colors, borders, radius, padding, gaps, type and shadows. A component that hard codes a color stops following themes on one side and silently drifts from the other.

- Read roles (`color.surface.raised`), not raw palette values.
- Add a component hook token (`button.primary.background`) only when a theme needs to change this component on its own.
- Check the component in every theme before calling it done. A token missing a dark value shows up here first.

## Documentation in the library

Put the essentials where designers meet the component, and link out for the rest.

- One or two sentences on what it is for, and when to use something else instead.
- Its status: planned, in progress, stable or deprecated, matching the code's status.
- A link to the coded component's documentation, such as its Storybook page, and the import path.
- Accessibility notes that the picture cannot show, such as the role, keyboard keys and the accessible name.
- Do and don't examples for the mistakes people actually make.

The page that documents the coded component is described in [design-tokens-and-systems.md](design-tokens-and-systems.md).

## Check parity

Compare the two views of one component on paper before you trust it.

1. List the code's contract from its source: the prop types, defaults, slots and the states its styles handle. Stories or the props table in the docs are a good second source.
2. List the design component's contract: its parts, options with their values and defaults, and the states it shows.
3. Compare them line by line. Write down each difference, such as an option only in design, a value spelled differently, a different default or a state drawn but never built.
4. Decide each difference with the owner of the leading side. Fix names on the side that follows, and open work for real gaps on the side that is missing them.

| Check | Same on both sides |
|---|---|
| Name | Component name, part names |
| Options | Option names, allowed values, defaults |
| States | Which states exist and what each looks like |
| Tokens | Which roles each part reads, in every theme |
| Content | Text limits, truncation, empty and long content |
| Accessibility | Role, keyboard behavior, focus style, target size |
| Status | Planned, stable or deprecated |

Some design tools can link a library component to its file in the repo, so the inspect view shows the real import. If the team uses such a link, keep it current as part of this check.

## Using library components in screens

- Build screens from library components, not from drawn boxes that look like them. A look-alike breaks the parity check and hides missing components.
- Change content through the component's options and text fields. Do not restyle one copy on a screen. If a screen needs something the component cannot do, propose a change to the library.
- Keep a local fork only as a labeled exception, with a note on why and a plan to fold it back.
- When a screen needs a component code does not have yet, mark it as new in the handoff so nobody assumes it exists.

## What to report

- The components checked or changed, and which side leads for each.
- Every parity difference found, how it was decided, and on which side it was fixed.
- Option counts that were cut, and why.
- Components or states that exist on one side only, with the follow-up opened.

## Related

- [design-library-method.md](design-library-method.md), design library, keeping tokens and themes in sync between the tool and the code.
- [components-and-states.md](components-and-states.md), component api, the full state list and API checklist for code.
- [design-tokens-and-systems.md](design-tokens-and-systems.md), component library, architecture, variant token maps and component documentation in code.
- [design-to-code-and-handoff.md](design-to-code-and-handoff.md), component mapping, finding the coded component for a design.
- [accessibility-wcag-22.md](accessibility-wcag-22.md), target size, the focus, contrast and target rules each component must meet.
- [theming-and-dark-mode.md](theming-and-dark-mode.md), themes, checking components in every theme.
