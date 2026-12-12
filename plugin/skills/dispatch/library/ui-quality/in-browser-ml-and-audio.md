# In-browser ML and audio

How to run a speech or other ML model in the user's browser with WebAssembly or WebGPU in a worker, cache its files, and play the audio it makes under the autoplay rules, with lock screen controls through Media Session.

Keywords: in-browser ml, on-device inference, webgpu, webassembly, wasm, transformers.js, onnx runtime web, kokoro-js, text to speech, tts, web worker, model caching, cache storage, cross-origin isolation, web audio, audiocontext, autoplay policy, media session, lock screen controls, web speech, speechsynthesis, wake lock, 온디바이스 ai, 브라우저 음성 합성, 웹 오디오, 자동 재생 정책, 미디어 세션, 모델 캐싱, 리스닝 앱

## When to open this

- Building a listening, reading or language app that speaks text, plays generated audio or runs a model on the device.
- Adding a model with transformers.js, ONNX Runtime Web or kokoro-js, and deciding between WebGPU and WebAssembly.
- Audio does not start, stops when the screen locks, or shows no controls on the lock screen.
- A page freezes while a model loads or runs.

Statuses come from the web-features data, version 3.50.0 published on 10 December 2026, which feeds the Baseline badges on MDN and web.dev, read on 12 December 2026. Library details come from the published packages read the same day, kokoro-js 1.2.1 (which depends on `@huggingface/transformers` 3.x, resolving to 3.8.1) and `@huggingface/transformers` 4.3.2.

## Decide where the model runs

| Option | Good for | Costs |
|---|---|---|
| A server API | Best quality, every language, every device | Per request cost, latency, the text leaves the device |
| A model in the browser | Privacy, offline use, no per request cost | A large first download, memory and battery, slow on weak phones |
| The browser's `speechSynthesis` | Zero download, works today | Voices and quality depend on the operating system, little control |

Often the answer is a mix. Use the on-device model where it fits the language and the device, and fall back to `speechSynthesis` or the server.

Check language support before choosing a model. kokoro-js 1.2.1 phonemizes only American and British English (its voice check returns only those two codes) and lists 28 English voices, so it cannot read Korean text. For Korean, use a `speechSynthesis` voice whose `lang` starts with `ko` when the device has one, or a server voice.

## Platform status

| Piece | Status |
|---|---|
| WebAssembly, fixed width SIMD, threads with `SharedArrayBuffer` | Widely available |
| Dedicated workers, module workers (`type: 'module'`) | Widely available |
| WebGPU | Limited. Chrome and Edge, Chrome on Android and Safari 26 are in the data. Firefox ships it only on some platforms, so it is not listed |
| Cache Storage, origin private file system, `navigator.storage.persist()` | Widely available |
| Web Audio, `AudioContext.resume()` | Widely available |
| `navigator.userActivation` | Widely available since 21 May 2026 |
| Media Session | Not Baseline as a whole, since Firefox for Android lacks it in the data. Desktop browsers and Safari 15 and later have it |
| `preservesPitch` on media elements | Widely available |
| Screen Wake Lock | Newly available since 31 March 2025 |
| `speechSynthesis` | Widely available |
| Speech recognition | Limited, Chromium 139 and Firefox 160 in the data, no Safari |

So WebAssembly is the baseline path and WebGPU is the fast path where present.

## Run the model in a worker

Loading and running a model blocks the thread it runs on for long stretches. On the main thread that freezes scrolling, typing and the play button, which shows up as poor INP. Put the model in a module worker and send it messages.

```js
// tts.worker.js
import { KokoroTTS } from 'kokoro-js';

let ttsPromise;
async function load() {
  const webgpu = 'gpu' in navigator && (await navigator.gpu.requestAdapter()) !== null;
  return KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', {
    device: webgpu ? 'webgpu' : 'wasm',
    dtype: webgpu ? 'fp32' : 'q8', // the README recommends fp32 on WebGPU
    progress_callback: (p) => self.postMessage({ type: 'progress', p }),
  });
}

self.onmessage = async ({ data }) => {
  ttsPromise ??= load();
  const tts = await ttsPromise;
  const audio = await tts.generate(data.text, { voice: data.voice ?? 'af_heart' });
  // audio.audio is a Float32Array of samples; transfer it instead of copying
  self.postMessage({ type: 'audio', id: data.id, samples: audio.audio, rate: audio.sampling_rate },
    [audio.audio.buffer]);
};
```

```js
// main thread
const worker = new Worker(new URL('./tts.worker.js', import.meta.url), { type: 'module' });
```

- `navigator.gpu` existing is not enough. `requestAdapter()` can resolve to `null` on blocked or unsupported hardware, so check the adapter and fall back to WebAssembly.
- Report progress from `progress_callback` and show the download size before starting. A model download is something the user should agree to, especially on a phone.
- For long text, `tts.stream()` yields one sentence at a time with its audio, so playback can start after the first sentence. Sentence splitting for your own chunking is covered in [modern-web-apis-and-javascript.md](modern-web-apis-and-javascript.md) with `Intl.Segmenter`.
- Keep one worker and one loaded model for the session. Loading per request repeats the expensive part.

## Cache the model files

transformers.js, and kokoro-js through it, stores downloaded model files in Cache Storage under the key `transformers-cache` by default (`env.useBrowserCache` and `env.cacheKey` in its settings). The second visit loads from the cache instead of the network.

- Call `navigator.storage.persist()` after the first successful download, so the browser does not evict hundreds of megabytes under storage pressure. Check `navigator.storage.estimate()` first and tell the user when space is short.
- Model files for your own runtime can go in the origin private file system instead, which suits large binary files. See [modern-web-apis-and-javascript.md](modern-web-apis-and-javascript.md).
- Pin the model revision you tested. A model id without a revision follows the latest upload, which can change output or size under you.
- Serve the files yourself when the app must not depend on the Hugging Face Hub, using transformers.js `env.remoteHost` or `env.localModelPath` with `env.allowLocalModels`.

## Cross-origin isolation for threads

Multi-threaded WebAssembly needs `SharedArrayBuffer`, which the browser only allows when the page is cross-origin isolated. Send these headers on the document.

```text
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp
```

Check `self.crossOriginIsolated` in the worker. Without isolation the runtime falls back to one thread, slower but working, so isolation is an optimization, not a requirement.

The cost is real. `require-corp` blocks cross-origin images, scripts and iframes that do not send `Cross-Origin-Resource-Policy` or CORS headers, and `same-origin` opener policy breaks sign in popups that talk back to the opener. The `credentialless` value of the embedder policy relaxes the first problem but is not in every browser. Test sign in, embeds and analytics after adding the headers.

## Playing the audio

Two ways to play generated samples, pick by what the app needs.

The `<audio>` element. Turn the samples into a WAV file and play it like any file. This is the better default for a listening app, because the lock screen, background play, Media Session and `playbackRate` with `preservesPitch` (slower speech at the same pitch, useful for learners) all work with media elements.

```js
// in the worker, post a WAV instead of the raw samples (RawAudio from transformers.js makes it)
self.postMessage({ type: 'wav', id: data.id, blob: audio.toBlob() }); // Blob of type audio/wav

// on the main thread
worker.onmessage = ({ data }) => {
  if (data.type !== 'wav') return;
  player.src = URL.createObjectURL(data.blob);
  player.playbackRate = 0.8; // preservesPitch is true by default
};
```

Revoke the old object URL with `URL.revokeObjectURL` when you replace it.

Web Audio. Schedule each chunk on one `AudioContext` for gapless playback of streamed sentences, or for effects and visualizers.

```js
const ctx = new AudioContext();
let nextStart = 0;

function playChunk(samples, rate) {
  const buffer = ctx.createBuffer(1, samples.length, rate); // resampled to the device rate on playback
  buffer.copyToChannel(samples, 0);
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.connect(ctx.destination);
  nextStart = Math.max(nextStart, ctx.currentTime);
  source.start(nextStart);
  nextStart += buffer.duration;
}
```

## Autoplay rules

Browsers block audible playback until the user has interacted with the page. Muted media and video without an audio track are not blocked.

- An `AudioContext` made before any interaction starts `suspended`. Call `ctx.resume()` inside the click or key handler of a play button.
- `audio.play()` returns a promise that rejects with `NotAllowedError` when playback is blocked. Catch it and show a play button, never retry in a loop.
- Do the unlocking first, synchronously in the handler, and then wait for the model. A click that awaits a long model load before calling `play()` or `resume()` can lose its activation in stricter browsers.

```js
playButton.addEventListener('click', () => {
  ctx.resume();                         // unlock now, inside the gesture
  worker.postMessage({ id: 1, text });  // the slow part happens afterwards
});
```

- `navigator.userActivation.hasBeenActive` tells you whether the user has interacted yet, so the first screen can show a start button instead of failing silently. `navigator.getAutoplayPolicy()` answers the question directly but is not in every browser, so feature detect it.
- Inside an iframe, the parent must grant `allow="autoplay"`.

## Lock screen and hardware controls with Media Session

Media Session shows title, artist and artwork on the lock screen, notification shade and connected devices, and routes headset and keyboard media keys to your handlers.

```js
if ('mediaSession' in navigator) {
  navigator.mediaSession.metadata = new MediaMetadata({
    title: 'Lesson 12, Ordering coffee',
    artist: 'Daily Listening',
    artwork: [{ src: '/art/lesson-12-512.png', sizes: '512x512', type: 'image/png' }],
  });

  const actions = {
    play: () => player.play(),
    pause: () => player.pause(),
    seekbackward: (d) => { player.currentTime -= d.seekOffset ?? 10; },
    seekforward: (d) => { player.currentTime += d.seekOffset ?? 10; },
    seekto: (d) => { player.currentTime = d.seekTime; },
    previoustrack: () => playSentence(current - 1),
    nexttrack: () => playSentence(current + 1),
  };
  for (const [action, handler] of Object.entries(actions)) {
    try { navigator.mediaSession.setActionHandler(action, handler); } catch { /* not supported here */ }
  }

  player.addEventListener('timeupdate', () => {
    if (!Number.isFinite(player.duration)) return;
    navigator.mediaSession.setPositionState({
      duration: player.duration, playbackRate: player.playbackRate, position: player.currentTime,
    });
  });
}
```

- Start playback from a user gesture and set the session up after `play()` resolves. Controls appear only while the page is playing media.
- Wrap each `setActionHandler` in `try`, since unsupported actions throw.
- The browser decides which tab receives media keys when several play, so use Web Locks or `BroadcastChannel` from [modern-web-apis-and-javascript.md](modern-web-apis-and-javascript.md) to keep one tab in charge.
- Previous and next track map naturally to previous and next sentence in a learning app.

## Keeping the screen on and speaking with the platform voice

- For a follow-along transcript the user reads while listening, `navigator.wakeLock.request('screen')` keeps the screen on. The lock is released when the tab is hidden, so request it again on `visibilitychange` when the page becomes visible. Do not hold it for audio only listening, where the screen can sleep.
- `speechSynthesis` needs no download. `getVoices()` is often empty at first, so wait for the `voiceschanged` event, then pick a voice by `lang` (for example one starting with `ko` or `en`). The voice list and quality vary by device, so let users choose and remember their choice.
- Speech recognition is limited and, depending on the browser, the audio may be processed by an online service. Tell users before recording, and offer typing as the alternative.

## Pitfalls

- A model that runs fine on a desktop can exhaust memory on a phone and crash the tab. Test on a real mid range phone, and offer the server or platform voice there.
- Loading the model on page load wastes data for people who never press play. Load on the first play, or after asking.
- WebGPU output can differ slightly from WebAssembly output. Check quality on both paths, not just the fast one.
- Background play on phones is most dependable with a media element playing. A Web Audio graph alone may be suspended when the screen locks, so test lock screen playback on iOS and Android before choosing it.
- Accessible controls still matter. Play, pause and speed must be real buttons with names, and status such as "Loading voice" belongs in a polite live region (see [accessibility-screen-readers-and-aria.md](accessibility-screen-readers-and-aria.md)).

## Check

1. The chosen model supports every language the app reads aloud, and Korean text never goes to an English-only model.
2. The model runs in a worker, the page stays responsive while it loads and runs, and progress is shown.
3. A second visit loads the model from cache with the network off, and persistence was requested.
4. Pressing play once starts audio in Chrome, Firefox and Safari, including iOS, and a blocked start shows a play button instead of failing silently.
5. Lock screen controls show the right title and work for play, pause and seek, and audio keeps playing with the screen locked on a real phone.
6. The WebAssembly path was tested with WebGPU unavailable.

## Related

- [modern-web-apis-and-javascript.md](modern-web-apis-and-javascript.md), opfs, web locks and intl.segmenter, storage, one tab in charge and sentence splitting.
- [frontend-performance-and-web-vitals.md](frontend-performance-and-web-vitals.md), inp and long tasks, proving the worker kept the page responsive.
- [components-and-states.md](components-and-states.md), loading and error states, what the player shows while the model loads or fails.
- [accessibility-screen-readers-and-aria.md](accessibility-screen-readers-and-aria.md), live regions, announcing loading and playback status.
- [i18n-and-rtl.md](i18n-and-rtl.md), korean and english text, language tags and text handling for both.
- [../verify-work/mobile-qa.md](../verify-work/mobile-qa.md), real device checks, lock screen and background playback on phones.
