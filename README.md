# Samsung One UI 9 — Gallery & Voice Recorder UI/UX Template

Drop-in front-end UI/UX recreations of Samsung's **One UI 9 Gallery** and **One UI 9 Voice Recorder**, structured as zero-build, zero-dependency ES modules (following the same host-driven architecture as [vesper-uiux](https://github.com/RadoslavSheytanov/vesper-uiux)).

**Live Demo:** [https://ofirk29.github.io/vesper-oneui9/](https://ofirk29.github.io/vesper-oneui9/)
- Standalone Gallery PWA: [gallery/demo.html](https://ofirk29.github.io/vesper-oneui9/gallery/demo.html) (`?theme=light` for Light Mode)
- Standalone Voice Recorder PWA: [recorder/demo.html](https://ofirk29.github.io/vesper-oneui9/recorder/demo.html) (`?preset=inception-30x`, `?preset=inception-20x`, `?preset=inception-40x`, `?theme=light`)

Each screen lives in its own folder with one ES module and one stylesheet, and automatically loads its own stylesheet from its folder.

## Repository Structure

| Path | What it is |
| --- | --- |
| `gallery/gallery.js` | One UI 9 Gallery ES module (`openGallery`, `createDefaultGalleryAlbums`, `DEFAULT_GALLERY_WORDS`) |
| `gallery/gallery.css` | Scoped `.og-` styles and CSS variables |
| `gallery/demo.html` | Fullscreen PWA demo page (`?open=pictures`, `?album=travel`, `?theme=light`) |
| `recorder/recorder.js` | One UI 9 Voice Recorder ES module (`openVoiceRecorder`, `LoopPlayer`, `SPEED_PRESETS`, `WAVE`, `barHeight`, `envelope`, `loudness`, `createDemoBuffer`, `playerFromAudioFile`) |
| `recorder/recorder.css` | Scoped `.ovr-` styles and CSS variables |
| `recorder/demo.html` | Fullscreen PWA demo page (`?preset=inception-30x`, `?preset=inception-20x`, `?preset=inception-40x`, `?preset=samsung-stock`) |
| `statusbar.css` | `#sbar` strip for Add-to-Home-Screen web apps |
| `index.html`, `studio.css`, `studio.js` | Interactive side-by-side showcase + **Edit Everything** live customizer & JSON exporter |

## Run Locally

Because the files are ES modules, serve the folder over HTTP:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Where to Customize

Search the repo for **`CUSTOMIZE:`** to jump straight to every editable block:
- **Colors, glass blur, radii, safe areas**: `gallery/gallery.css` (`--og-*`) and `recorder/recorder.css` (`--ovr-*`)
- **UI labels & icons**: `DEFAULT_GALLERY_WORDS` / `ICONS` in `gallery/gallery.js`, `DEFAULT_RECORDER_WORDS` / `ICONS` in `recorder/recorder.js`
- **Sample albums, photos & recordings**: `SAMPLE_PHOTOS`, `createDefaultGalleryAlbums()` in `gallery/gallery.js`, `createDefaultRecordings()` in `recorder/recorder.js`
- **Waveform scale, colors & speed range**: `PT_PER_SEC`, `BARS_PER_SEC`, `WAVE`, `minSpeed`, `maxSpeed`, `speedStep` in `recorder/recorder.js`

## Gallery API

```js
import { openGallery } from './gallery/gallery.js';

const gallery = await openGallery(document.body, {
  albums: [
    {
      id: 'travel',
      name: 'Travel',
      displayCount: 39,
      cover: 0,
      pictures: [
        { src: 'thumb-1.jpg', full: 'full-1.jpg', title: 'Lake' },
        { src: 'thumb-2.jpg', full: 'full-2.jpg', title: 'Coast' }
      ]
    }
  ],
  openOn: 'albums', // 'albums' | 'pictures' | 'collections' | 'menu'
  theme: 'dark',    // 'dark' | 'light' | 'auto'
  words: { title: 'Albums', essentialTitle: 'Essential albums', viewAll: 'View all' },
  on(name, detail) {
    // name: 'screen' | 'photo' | 'photo-close' | 'favourite' | 'album-create'
    console.log(name, detail);
  }
});

// Runtime host methods (everything editable):
gallery.current();                  // 'albums' | 'view-all' | 'album' | 'pictures' | ...
gallery.inView();                   // [{ album, index, visible }]
gallery.setPictures('travel', newPictures);
gallery.setAlbum('travel', { name: 'Trip', displayCount: 42, hasNewDot: true });
gallery.setAlbums(allAlbums);
gallery.setWords({ title: 'Gallery', viewAll: 'See all' });
gallery.exit();
```

## Voice Recorder API (Vesper Inception Speed Rates Ready)

Defaults to Vesper's **Inception** speed range (**30× slower → 1.0x**), with built-in **20× slower → 1.0x**, **40× slower → 1.0x**, and **Samsung Stock (`0.5x → 2.0x`)** presets plus full custom `minSpeed` / `maxSpeed` / `speedCurve` (`auto` | `log` | `linear`) control:

```js
import { openVoiceRecorder, LoopPlayer, SPEED_PRESETS } from './recorder/recorder.js';

const player = new LoopPlayer(audioBuffer);

const vr = await openVoiceRecorder(document.body, {
  player,                      // Any 6-member player: { playing, duration, play, pause, seek, position, level }
  title: 'Voice 250830_151505',
  speedPreset: 'inception-30x', // 'inception-30x' (default) | 'inception-20x' | 'inception-40x' | 'samsung-stock'
  // Or override any bound manually:
  // minSpeed: 1 / 30,         // Supports down to 0.01x (100x slower)
  // maxSpeed: 1.0,            // Supports up to 8.0x
  // initialSpeed: 1 / 30,     // Starts slow at the left end of the slider
  // speedCurve: 'auto',       // 'auto' (log when minSpeed < 0.2, linear otherwise) | 'log' | 'linear'
  // formatSpeed: (rate, p) => `${rate.toFixed(2)}x`, // Optional custom display label
  initialDrawer: 'speed',      // 'none' | 'tools' | 'speed'
  skipSeconds: 'auto',         // 'auto' (±1s under 15s, ±5s for 15s+) or any number
  onSpeed: (rate, p) => player.setRate(rate),
  onPlay: (playing) => {},
  onBack: () => {}
});

// Runtime host methods (everything editable):
vr.applySpeedPreset('inception-40x');     // Switches to 40x slower -> 1.0x and starts at 1/40x
vr.applySpeedPreset('inception-20x');     // Switches to 20x slower -> 1.0x and starts at 1/20x
vr.setSpeedRange(1 / 30, 2.0, 0.005);     // Custom bounds — automatically aligns the 1.0 tick under 1.0x!
vr.setSpeed(1.0);
vr.setTitle('Evening Note');
vr.setLength('01:07.6');
vr.setDrawer('tools');
vr.setWords({ skipSilences: 'Skip silence' });
vr.close();
```
