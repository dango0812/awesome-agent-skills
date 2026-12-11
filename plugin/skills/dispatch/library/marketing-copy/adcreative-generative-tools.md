# Generative tools for ad visuals, voice and video

Choose between image generation, video generation, voice synthesis and code-based video for ad production, combine them into a hybrid workflow for scale, budget roughly, and request the right dimensions for each placement. Models, prices and features change every few months, so check vendor documentation before pinning a model or quoting a cost.

Keywords: generative ai ads, ai image generation, ai video generation, text to speech, voice cloning, code based video, templated video, image to video, ad image sizes, creative production at scale, 생성형 AI 광고, AI 이미지 생성, AI 영상 생성, 음성 합성, 템플릿 영상, 광고 이미지 사이즈

## Which category for which need

| Need | Category | Options include (as of late 2026) |
|---|---|---|
| Static ad images | Image generation | GPT Image, Gemini image models, Flux, Ideogram |
| Images with legible text | Text-capable image generation | Ideogram, Gemini image, Recraft |
| Short video ads, 6 to 30 seconds | Video generation | Veo, Kling, Runway, Seedance |
| Video with voiceover | Video generation with native audio, or video plus a voice tool | Veo, or a video model plus a voice tool |
| Voiceovers, multilingual versions, a cloned brand voice | Voice generation | ElevenLabs, OpenAI speech, Cartesia, open-source local engines |
| Product mockups and consistent variations | Image generation with multiple reference images | Flux, Gemini image |
| Templated or personalized video at scale | Code-based video | Remotion, Hyperframes |

Selection rules of thumb.
- Text or headlines inside the image, use a text-capable model.
- Product consistency across variations, use multi-reference generation.
- Quick iterations on an existing image, use an editing-capable model.
- Polished final assets, use the highest-quality tier.
- High volume at low cost, use the fast, lite or mini tiers.
- Cinematic camera movement, pick a model known for camera control.
- Both exploration and scale, use AI generation for hero creative and code-based video for variations.

Interface screenshots should be built as HTML copies of the real app rather than generated, since generated interfaces come out garbled. Keep generation for photographic and illustrative visuals ([adcreative-video-reveal-and-motion.md](adcreative-video-reveal-and-motion.md)).

## Voice

Use voice tools for voiceovers on generated or templated video, multilingual versions of a winning ad, and a consistent cloned spokesperson voice (only with the speaker's consent). Local open-source engines avoid per-character costs and keep unreleased material on the machine. Workflow: write the script, generate one continuous take, transcribe with word timestamps for captions, then lay visuals to the voice. Disclose synthetic voices where platforms or law require.

## Code-based video

Video defined in code renders the same template with different data, which suits product catalogs, headline and call-to-action variants, localized versions, personalized videos (name, company, metric), and chat reveal formats once a script wins. Workflow: build a template from a winning pattern, feed it a data file of variations, batch render, and keep renders deterministic. Check each framework's license terms for commercial use.

## Rough costs for 100 variations

Order-of-magnitude estimates from vendor prices checked in late 2026, not quotes.

| Approach | Approximate cost |
|---|---|
| 100 static images through an image interface | About $3 to $25 (roughly $0.03 to $0.25 per image) |
| 100 fifteen-second generated videos at about $0.15 per second with audio | About $225 |
| 100 fifteen-second templated videos | Render compute only if self-hosted |
| 10 generated hero videos plus 90 templated | About $22 plus render time |

Worked check. 100 videos times 15 seconds times $0.15 is $225, and 10 videos is $22.50.

## Hybrid workflow for scale

1. Generate hero creative with AI tools for exploration and quality.
2. Build code-based templates from the winning patterns.
3. Batch produce variations from data (products, headlines, calls to action).
4. Keep using AI generation for new angles and templates for scale.

Every claim, statistic and testimonial in generated output still follows the grounding rules in [adcreative-process.md](adcreative-process.md), and platforms label AI-generated media, so follow their disclosure rules.

## Image dimensions to request

Put the dimensions in the generation prompt to avoid cropping.

| Platform | Placement | Ratio | Size |
|---|---|---|---|
| Meta | Feed single image, carousel | 1 by 1 | 1080 by 1080 |
| Meta | Stories and reels | 9 by 16 | 1080 by 1920 |
| Google Display | Landscape | 1.91 by 1 | 1200 by 628 |
| Google Display | Square | 1 by 1 | 1200 by 1200 |
| LinkedIn | Feed landscape | 1.91 by 1 | 1200 by 627 |
| LinkedIn | Feed square | 1 by 1 | 1200 by 1200 |
| TikTok | Feed | 9 by 16 | 1080 by 1920 |
| X | Feed | 16 by 9 | 1200 by 675 |
| X | Card | 1.91 by 1 | 800 by 418 |

Check current placement specs before export ([adcreative-platform-specs.md](adcreative-platform-specs.md)).

## Related

- [adcreative-video-reveal-and-motion.md](adcreative-video-reveal-and-motion.md), motion ad, the generated poster-to-video pipeline.
- [image-creation.md](image-creation.md), image creation, broader marketing image work.
- [video-production.md](video-production.md), video, production beyond generation.
- [content-ai-prompts.md](content-ai-prompts.md), prompt templates, testing and versioning prompts.
