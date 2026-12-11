# AI video prompting and camera motion

Write prompts that AI video models render well, from the basic subject, action and camera formula to a seven-part camera motion contract that stops backgrounds warping during dynamic moves.

Keywords: ai video prompt, video generation, camera movement, dolly, orbit, crane, parallax, motion contract, b roll prompt, aspect ratio, image to video, cinematic shot, AI 영상 프롬프트, 영상 생성, 카메라 무빙, 시차, 시네마틱 샷, 화면 비율

## The basic formula

A strong video prompt names six things in order.

Subject, then action, then camera movement, then visual style, then lighting and mood, then technical specs.

Examples by use.

- Product hero. A slim laptop on a plain white desk with a dashboard glowing on screen; the camera slowly orbits 180 degrees around the desk; soft volumetric light from the left; shallow depth of field; polished commercial look; 4K.
- Lifestyle b-roll. A woman in a modern shared office smiling at her phone; natural window light; candid documentary feel; handheld camera with slight movement; warm grade.
- Abstract brand. Liquid gold particles flowing into the shape of a network graph on a dark background; particles catch the light as they move; slow-motion macro style; strong rim light.
- Software explainer scene. Overhead shot of a team around a table pointing at charts; camera slowly pushes in; bright modern office; clean corporate style; even light; 1080p.

## Camera vocabulary models understand

| Term | Effect |
|---|---|
| Static | Locked camera |
| Pan left or right | Camera rotates horizontally |
| Tilt up or down | Camera rotates vertically |
| Dolly in or out | Camera physically moves toward or away from the subject |
| Orbit | Camera circles the subject |
| Tracking shot | Camera follows a moving subject |
| Crane or aerial | Camera rises or descends |
| Handheld | Slight shake, documentary feel |
| Zoom | Lens focal length changes; not the same as a dolly |
| Slow push | Gradual dolly in that builds focus or tension |

## Style keywords

- Cinematic: cinematic color grade, anamorphic flare, shallow depth of field, film grain, 35mm film.
- Commercial: clean commercial lighting, bright and airy, professional corporate look, even diffused light.
- Documentary: handheld documentary style, natural light, candid and unposed, observational camera.
- Social: vertical 9 by 16, fast cuts, bold text overlays, high contrast and saturated color.

## Model tips

Version limits change often, so check the current documentation before relying on any figure below.

- Veo. Generates sound with the video, so describe the audio. Clips come in 4, 6 or 8 seconds, so write one shot per prompt. Likes detailed descriptive prompts. State the ratio. Accepts a first frame, first and last frames, or reference images.
- Runway. Be precise about camera movement. Image to video works from a reference frame, so supply one. A video to video model restyles existing footage. Keep prompts short and specific.
- Kling. Longer single clips than most (the source reports up to 30 seconds on version 4.0, unverified here). Suits one continuous take, and audio comes with the clip. Simple scenes with few subjects hold together better over a long clip.
- Pika. An app for quick experiments; animates stills; suits short clips; less camera control.

## Common prompt mistakes

| Mistake | Why it fails | Fix |
|---|---|---|
| "A person using our app" | No visual detail | Describe the person, setting, light and camera |
| Asking for text or logos | Models rarely render readable text | Add text afterward in an editor or template |
| "Make it viral" | Not a visual instruction | Describe the look you want |
| Prompts past about 200 words | Models lose focus | Keep to roughly 50 to 100 specific words |
| No camera direction | Random or static camera | Always state a movement or "static" |
| "Realistic" alone | Too vague | "Photorealistic, natural light, shot on a cinema camera" |

## Workflow

1. Find a real reference video that looks like what you want.
2. Break it down into subject, action, camera, style and mood.
3. Generate three or four variations of the same idea with different angles or styles.
4. Refine the best one.
5. Composite the AI footage with text and overlays made in your editor or template.

## Aspect ratios

| Placement | Ratio | Resolution |
|---|---|---|
| YouTube | 16 by 9 | 1920 by 1080 or 3840 by 2160 |
| Vertical short video | 9 by 16 | 1080 by 1920 |
| Instagram feed | 1 by 1 or 4 by 5 | 1080 by 1080 or 1080 by 1350 |
| Website hero | 16 by 9 | 1920 by 1080 |
| LinkedIn | 16 by 9 or 1 by 1 | 1920 by 1080 |

## Cost habits

- Iterate at low resolution and upscale only the final.
- Draft on the cheapest model per second and switch to a premium model for finals (the source names Kling as cheapest; prices move, so check).
- Image to video from a reference frame saves credits and usually looks better.
- Batch similar prompts where volume pricing exists.
- Keep and reuse b-roll across videos.

## When dynamic moves warp, use the motion contract

Diffusion video models do not hold a true 3D map of the scene. They approximate space from learned motion patterns between frames, so loose words like "cinematic orbit" or "dramatic zoom" often produce melting backgrounds, perspective jitter or morphing characters. The fix is to compile the shot idea into seven explicit slots.

1. Anchor axis. One fixed origin point in the scene the move is built around.
2. Optical mechanism. Physical camera travel (dolly, track, crane, jib, orbital arm) or an optical zoom, never left ambiguous.
3. Velocity profile. A steady rate, or ease in and ease out.
4. Subject lock. What the frame tracks (eye line, torso center), or a pan decoupled from the subject.
5. Parallax. How fast foreground elements move relative to the far background.
6. Environmental response. Light shifts, lens reflections, weather and refraction during the move.
7. Terminal landing. The fixed end frame, focal plane and final framing.

Worked example. Brief: a samurai on a mountain peak at dusk; the camera starts behind him and cranes up into a high wide view.

- Camera. Crane arm rising about 2.5 meters while tilting down about 30 degrees along the center line, at a steady slow rate.
- Subject anchor. His back held in the bottom-center third, a sharp silhouette against the setting sun.
- Parallax. Cherry blossoms in the near foreground move fast across frame, the ridge moves slowly, distant clouds do not move.
- Landing. Settles on a high wide establishing shot with the horizon on the top third.

Headless default: when a user gives a loose shot idea, return the seven slots filled in plus a single compiled prompt paragraph, and keep the basic formula order inside it.

## Camera mechanics behind the contract

- Translation axes. Dolly moves along the depth axis, truck moves sideways, boom or pedestal moves up and down. Rotation is pan (yaw), tilt (pitch) and roll.
- Dolly versus zoom. A zoom changes the field of view without changing perspective. A dolly moves the camera, so the angles between near and far objects change. Asking for one while meaning the other is a common cause of warping.
- Parallax. When the camera moves sideways, an object's apparent speed across the frame falls roughly in proportion to one over its distance. The source describes this as inverse square while writing the formula as one over distance; the one-over-distance form is the correct geometry, checked in the lab note below.
- Ease curves. Real cranes and dollies have inertia, so starts and stops ease. Gimbals and stabilizers remove fast jitter but keep the slow path.
- Practical guardrails. Give the scene one clear focal origin, keep clear space between foreground occluders and the horizon, and keep lateral moves slow. The source reports that around 0.3 to 0.8 meters per second stays stable and above about 1.2 meters per second shears the background; these figures are unverified and model dependent, so treat them as a starting point.

Lab note. For sideways camera speed v and object distance d, the angular speed is v divided by d (small angles), so an object twice as far moves half as fast across the frame. Checked by hand with v of 1 meter per second at 2 and 4 meters giving 0.5 and 0.25 radians per second.

## Related

- [video-production.md](video-production.md), ai video generation, choosing the approach and tools.
- [image-creation.md](image-creation.md), image to video, making the reference frame first.
- [video-editing.md](video-editing.md), b roll, cutting generated footage into an edit.
- [adcreative-generative-tools.md](adcreative-generative-tools.md), generation, creative tools for paid ads.
