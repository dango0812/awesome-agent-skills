# Phone-native reveal ads and generated motion ads

Two producible video ad families: dramatized phone-surface reveals (a chat thread, an assistant answer, a private note, a nearby file share) where the brand emerges inside a familiar interface, and faceless motion ads built from styled poster stills, gentle animation, narration and word-timed captions.

Keywords: chat reveal ad, imessage ad, text message ad, assistant answer ad, notes app ad, airdrop ad, dramatized conversation, motion ad, faceless video, explainer ad, poster style, image to video, voiceover captions, 채팅 리빌 광고, 메시지형 광고, 모션 광고, 페이스리스 영상, 설명형 광고, 생성형 영상 광고

## Phone-native reveals

A 9 by 16 video recreates a familiar phone surface in real time and lets the brand appear inside it. The flagship is a chat reveal. Someone sends a screenshot of a result, a friend reacts and asks what it is, and the thread reveals the brand, often with a promo code, over about 15 to 22 seconds, then a static end card. It borrows the most-read interface there is and mirrors how real recommendations happen, so the pitch lands conversationally before the skip reflex fires. Practitioners report it performing strongly on Meta.

A tension to know. Fake native interface ads sit in the F tier of the format map ([adcreative-video-ads.md](adcreative-video-ads.md)) because a familiar interface stops everyone without qualifying anyone. A reveal works only when the hook attachment is specific to the buyer and the dramatization is obvious. Test both against your own data.

Fit. Good for curiosity-driven discovery ("what app is that?"), promo codes, products with a screenshot-able result (a number, a dashboard, a receipt, a before and after), and UGC-style angles without creators. Poor for considered business purchases, products with nothing to screenshot, and categories whose compliance review will not approve dramatized conversations.

### Honesty rules

It is a dramatization, a legitimate device under two rules. Every claim in the thread is true of the product and grounded in a real result, review or fact ([adcreative-process.md](adcreative-process.md)). The thread is never presented as a real testimonial (no real customer names, no "actual text from a customer" framing). If a claim needs a disclaimer on the landing page, it needs one here. Interface designs are other companies' trade dress, so get legal review or use a generic messaging or assistant skin.

### Angles

Pick the angle before writing. The strongest hooks carry a specific number, a small act of self-trust, or a physically novel product mechanic.

| Angle | Hook attachment | Reveal |
|---|---|---|
| Result as screenshot | A number that brags by itself (race time, app summary, dashboard) | "X minutes a day, that is it" |
| Setup flex | A photo of a space (tiny home gym, desk setup) | "This is the whole setup" |
| Cancellation moment | A cancellation confirmation | "$X a month to $Y, do the math" |
| Feature as punchline | A short clip of the product mechanic | The mechanic is the brand |
| Friend asks friend, inverted | The peer opens with the wow ("how are you doing this") | You reply with the brand |
| Receipt as hook | A mundane statement or store receipt | A small act of self-trust |

### Anatomy and script rules

```text
0:00  Hook attachment lands
      short reactions 250 to 450 ms apart
0:06  The question, "what app is that?"
      typing indicator, then the brand reply
0:12  The pitch in texting voice, one or two bubbles
0:15  The code inside a bubble, link-underlined
0:17  A beat of silence, then the closer ("ok downloading")
0:18  300 ms crossfade to a static end card (logo, code, tagline, about 3 s)
```

- 8 to 14 bubbles. Real texting voice (lowercase, fragments, at most one emoji per message, no marketing adjectives). Read it aloud and cut anything that sounds like ad copy.
- The brand appears once, late, only after someone asks.
- Rhythm, not a metronome. One-word reactions 250 to 450 ms apart, sentence replies with 600 to 900 ms of air, about 600 ms of silence before the final reaction.
- Typing indicators before sentence-length replies. The code appears in a bubble and again on the end card.

### Production

Route 1, full control. Store the thread as data (participants, ordered messages, attachments, typing flags, theme). Render the chat interface in HTML and CSS, dark theme or inside a phone frame over a relevant background (the framed version reads more native). Keep all bubbles hidden with `display: none` rather than zero opacity so the thread grows, and reveal them from a timeline in one continuous recording, since reloads between scenes flicker. Type the composer for every sent bubble with text exactly matching the sent bubble, at 12 to 15 characters a second with about 30 percent jitter. Record headlessly at native 1080 by 1920, setting both the viewport and the recording size, since recording small and upscaling blurs text. Layer sound effects from the same timeline so they land on bubble pops. Render the end card as a fixed-frame clip at identical resolution, pixel format and frame rate before crossfading. Export the 9 by 16 master and a 1 by 1 center crop.

Route 2, templated scale. Once a script structure wins, rebuild it as a code-based video composition with the thread as input data, so variants are data changes ([adcreative-generative-tools.md](adcreative-generative-tools.md)).

Craft that sells the illusion. Use recordings of the platform's real send and receive sounds (public-domain recordings exist), normalized loud, never generic notification sounds. No sound when the typing indicator appears, the most common tell, with the receive sound only when the bubble lands. A quiet lo-fi music bed around 30 percent volume, high-passed near 60 Hz, fading about 1.5 seconds before the code. A static end card with the real logo file, no drifting zoom. Build hook screenshots as HTML copies of the real app's look rather than AI-generated interfaces, which come out garbled, and keep image generation for photographic hooks. When mixing audio, disable automatic volume division across inputs and limit just under full scale.

Checklist. Claims grounded, texting voice, brand only after the ask, silent typing indicators, effects on the pops, full composer drives, no flicker except the final crossfade, the code underlined and on the end card, a static end card with the real logo, native resolution with a cropped square, 600 to 800 ms before the crossfade, no clipping.

Iterate in this order: the hook attachment (it is the thumbnail and first two seconds), the angle, the code phrasing, the peer persona, then length (12 against 8 bubbles). The same pipeline extends to other chat or search surfaces.

### Other surfaces

| Surface | Mechanic | Use when |
|---|---|---|
| Chat | A friend's recommendation | Products discovered through shared results |
| AI assistant | An authoritative answer to the viewer's own question | The problem is question-shaped |
| Notes app | A private confession made public | Transformation or realization angles |
| Nearby file share | A spontaneous share with an accept or decline choice | Things people pass to each other (a deal, a link, a find) |

Assistant reveal. The typed question is the customer's verbatim question, awkward phrasing included. Type the question at thumb pace and stream the answer in word chunks (two distinct rhythms), formatted the way assistants really format, scannable. The answer names the real mechanism, then the solution category, and the brand lands in the recommendation or a typed follow-up. Compliance is strictest here, since the answer is ad copy in an authority costume. Every claim needs full substantiation, and no health, medical or financial advice in a fabricated answer without legal review.

Notes reveal. Confession, not conversation. The title is the hook ("Things nobody told me about 45"). Keyboard taps only, typed at thumb pace with at most one typo correction. Get the notes interface right and fit the note to the frame. Write in first person, with the product the least enthusiastic line in the note, drawn from a composite of true customer stories.

File-share reveal. The incoming share card is the hook, from the receiver's view, and the accept tap is the reveal. The preview thumbnail earns the tap. Name the sender like a real device ("Sarah's phone"), never the brand. Keep the transfer progress ring, which makes it read as real, and get the translucent card and button colors right. Sender view suits advocacy angles. Never imply a real person actually shared it.

## Generated motion ads

A 15 to 45 second faceless concept or explainer video from only a concept: a styled poster still per beat, brought to life with subtle motion, narrated, with word-timed captions. Practitioners report roughly $3 to $6 in generation costs and about 15 minutes per video (unverified, prices change). The still carries the idea, one literal and slightly surreal visual per beat, and motion only makes it breathe. It is animated poster design, not filmmaking.

Use for concept and explainer ads ("your CRM is a junk drawer"), top-of-funnel social video, and brand-response work where an owned style beats stock UGC. Not for demo or proof ads (screen recordings win), testimonials, or anything needing a real product shot as evidence.

Pipeline.
1. Script three to six beats, 20 to 45 seconds of voiceover, one idea per beat, calm and specific, ending on one call to action.
2. Generate one poster still per beat with a style formula. Approve beat 1, then pass it as a reference image for later beats so the set reads as one series. Fix garbled label text by regenerating with a shorter phrase.
3. Animate each still for 5 to 8 seconds with an image-to-video model. Motion belongs to objects already in the frame and the composition never changes.
4. Record one continuous narration take, transcribe with word timestamps, cut beats at sentence boundaries, and burn captions in groups of two or three words.
5. Assemble beats trimmed to their narration (hold the last frame to pad), loudness-normalize (for example `I=-16:TP=-1.5:LRA=11`), and export each aspect ratio.

Style library. Keep one style per campaign so the account builds a recognizable look.
- Characterful styles. Screen-print collage (saturated background, newsprint grain, a halftone cutout subject with a die-cut outline and torn edges, a few flat accent shapes, a torn-paper label). Flat vector explainer (simple subject, bold flat shapes, solid brand-color background, two or three accents, a clean banner label, no outlines or texture). Papercraft diorama (layered hand-cut paper with real shadows, slightly imperfect cuts, a cut-paper banner). Pop-art comic (black ink outlines, dot shading, flat process colors, a starburst, a caption box, aged paper). Claymation (plasticine with fingerprints, clay backdrop and props, warm studio light, a clay sign).
- Brand-flexible styles driven by tokens. Define field (the neutral ground), ink (drawing and type color), one scarce accent, type feel and any brand constraints, then use monoline editorial (thin single-weight lines, generous whitespace, one accent sweep), Swiss typographic (the label set huge on a grid with a small photo cutout and one accent rule), wireglow (a light wireframe on near-black with one glowing accent beam, for dark-mode brands) or duotone screenprint (a photo in ink and accent on off-white with coarse grain). Keep the accent to one element per frame, which makes it read designed rather than generated.

Motion prompt. "Subtle living [style] motion of the existing elements only. [One literal motion tied to the concept, such as the pile inflating]. [A secondary ambient motion, such as drifting accents or a gentle push-in]. Every element visible now is the only thing that ever appears, and the composition stays exactly as it is." Line styles animate as drawing motions, wireglow as a pulsing beam, duotone as grain shimmer and a slow push.

Gotchas.
- Video models add photoreal hands reaching into frame, and "no hands" makes it worse. Never mention hands, describe motion as belonging to objects, and keep the composition clause.
- Check every clip's last two seconds, where intrusions and style drift appear, and trim or regenerate.
- One dominant motion per beat.
- Speech-to-text mishears sound-alikes ("laws" as "loss"), so check the transcript against the script and use unambiguous call-to-action words.
- Keep captions (about 60 percent height) clear of the poster label (about 80 percent), never overlapping, shrinking long groups.
- Put the brand or label in the poster itself so it survives silent autoplay, front-load the concept in beat 1, and regenerate stills per aspect ratio rather than cropping.

Compliance. Fully synthetic characters avoid likeness issues, but platforms label AI-generated media, so follow their disclosure rules, and never invent statistics or testimonials in the narration.

## Related

- [adcreative-video-ads.md](adcreative-video-ads.md), vertical video spec, safe zones and caption rules both families follow.
- [adcreative-generative-tools.md](adcreative-generative-tools.md), image to video, the generation tools and costs.
- [adcreative-process.md](adcreative-process.md), grounded inputs, the claims every script must trace to.
- [video-production.md](video-production.md), video, broader production practice.
