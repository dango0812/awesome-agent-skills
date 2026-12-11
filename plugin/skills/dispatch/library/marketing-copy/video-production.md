# Marketing video production

Plan and produce marketing video (demos, explainers, social clips, ads, tutorials) by choosing among programmatic video, AI generation, AI avatars and editing tools, then following the workflow for each video type, including personalized films per account and an agent-run pipeline.

Keywords: marketing video, video production, product demo video, explainer video, programmatic video, remotion, hyperframes, ai video generation, ai avatar, video repurposing, personalized video, b roll, 마케팅 영상, 영상 제작, 제품 데모 영상, 설명 영상, AI 아바타, 프로그래매틱 영상

## Before starting

Read the context file and any brand file for colors, type, logos and motion style ([positioning-context-doc.md](positioning-context-doc.md)). Then settle the goal (demo, explainer, testimonial, social clip, ad, tutorial), platform and length, whether a presenter is needed (avatar, voiceover or screen recording), existing assets (screenshots, logos, footage), whether footage must be generated, one-off or template, the tech stack, available tool access and budget. Headless, pick the cheapest approach that meets the goal and say why.

## Choose the approach

| Approach | Good for | Options include | Use when |
|---|---|---|---|
| Programmatic | Templated, data-driven, batch video | Hyperframes (HTML), Remotion (React) | Product updates, personalized videos, recurring content |
| AI generation | Original footage from prompts | Veo, Runway, Kling, Seedance and others | B-roll, hero shots, scenes you cannot film |
| AI avatars | A talking-head presenter without filming | Avatar platforms | Explainers, tutorials, multilingual content |
| Editing and repurposing | Cutting long content into clips | Transcript editors, auto-clippers, mobile editors | Podcasts and webinars into social clips |

Start from strategy, not tools.

## Programmatic video

Both main frameworks render web pages to video in a headless browser. With Hyperframes you write HTML, CSS and JavaScript, the root element sets canvas and duration, each on-screen element is a clip with start, duration and track, and a paused animation timeline drives motion. With Remotion you write React components that read the current frame number and return what is on screen, with props driving content. Pick by what the team and source material already are (existing HTML or browser animations, or a React codebase). Check each project's docs for rendering, licensing and features, which change quickly.

## AI generation

Models, clip lengths and prices change every few months, so check vendor docs. As of late 2026 most clips are short (often 4 to 8 seconds, some models up to about 15 to 30), several generate sound with the video, several accept reference images for consistency, and some open-weight models can be self-hosted under licenses that may exclude some regions. Plan a 30-second video as several shots unless the chosen model makes that length in one pass.

Prompt with subject, action, camera, style and mood, for example "a close-up of hands typing on a laptop, shallow depth of field, warm office light, camera slowly pulls back to reveal a modern workspace, cinematic grade." Common mistakes are vague subjects, no camera movement, no style, and asking for readable text, which models render poorly (use programmatic overlays). More in [video-ai-prompting.md](video-ai-prompting.md).

| Use | AI generation | Stock |
|---|---|---|
| The exact scene imagined | Yes | Rarely matches |
| Consistent style across clips | Yes | Hard |
| Recognizable real places | No, it hallucinates | Yes |
| Specific products or brands | No, use programmatic | No |
| Quick b-roll | Either | Faster |

## AI avatars

An avatar delivers a script with lip-sync and gestures. Platforms offer stock avatars in many languages and custom "digital twins" recorded from a short on-camera sample plus a consent clip. Plans are usually metered in credits with length caps, so check current pricing. Use avatars for recurring updates, multilingual versions and personalized outreach at scale, not for authentic founder content (film yourself), product walkthroughs (screen record) or creative pieces (generate). Test the higher-quality avatar models on a short script before committing, since uncanny avatars hurt trust. Disclose synthetic presenters where required.

## Editing and repurposing

Clean up long content with a transcript editor (remove filler), auto-extract five to ten best moments with a clipping tool, add captions and platform styling in a mobile editor, then distribute to short-form feeds and LinkedIn ([social-repurposing.md](social-repurposing.md)). To copy the style of an edit you admire, break it into an edit spec (cut rhythm, captions, punch-ins, on-screen text, sound) and apply it to your footage ([video-editing.md](video-editing.md)).

## Workflows

Product demo. Script the key features and value ([copy-frameworks.md](copy-frameworks.md)), screen record the flow, add titles, callouts and transitions programmatically, generate establishing or lifestyle b-roll if useful, add narration (your voice or an avatar), export to platform specs. Scripted in-app recordings and code-rendered product films are in [video-product-demos.md](video-product-demos.md).

Explainer. Script problem, solution and call to action, choose a presenter (avatar or voiceover with visuals), build visuals (programmatic slides, screen recordings, generated scenes), always caption, export landscape for sites and vertical for social.

Batch social clips. Build one master layout per aspect ratio, feed data rows (features, testimonials, statistics), render every row through each layout, check the peak-zoom frame of each size for cropped products, logos or text, caption per platform, schedule.

Personalized film per account. One-off prompting takes many iterations per film, so build a foundation for volume:
1. A product component library, key screens rebuilt as reusable components.
2. Motion primitives (camera pushes, screen handoffs, click rhythm) reused everywhere, so one fix reaches every film.
3. A menu of company-agnostic demo flows, each a short list of beats.
4. A per-account script drafted from call notes, `CRM` win and loss data and account research ([../research/account-research.md](../research/account-research.md)), showing a fictional company on screen, narrated by a cloned voice only with the narrator's consent.
5. A render engine that turns a beat list into a film (camera, transitions, captions, pointer timing, end card).
6. Automated checks with contact sheets flagging clipped text, small type and stray pointers before a person watches.
7. One tracker row per film (account, flow, status, links).

Start with a storyboard for the first film. Expect tool limits at volume, so run parallel lanes and batch overnight.

## Agent-run pipeline

An agent writes the script from product context, generates templated video programmatically, generates avatar footage or b-roll through tool interfaces, and assembles the cut. It works because programmatic frameworks are code any coding agent can write and generation tools expose standard interfaces. A person still reviews before publishing.

## Common mistakes

1. Picking tools before deciding the video.
2. Generated text inside footage, use overlays.
3. Uncanny avatars.
4. No captions, when most social video plays silent (a widely cited figure is about 85 percent, unverified).
5. Wrong aspect ratio (9 by 16 social, 16 by 9 sites and YouTube, 1 by 1 feeds).
6. Over-producing, since authentic often beats polished on short-form platforms.
7. Cropping the product with a full-canvas photo plus a push-in, so fit photos inside a margin and keep zoom small.

## Related

- [video-product-demos.md](video-product-demos.md), product demo, scripted recordings and code-rendered films.
- [video-editing.md](video-editing.md), video editing, edit specs and cut structure.
- [video-youtube.md](video-youtube.md), youtube, channel and long-form video strategy.
- [adcreative-video-ads.md](adcreative-video-ads.md), video ads, paid video formats and specs.
