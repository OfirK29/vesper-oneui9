/**
 * Interactive Showcase & Live Everything-Editable Studio
 * Mounts both One UI 9 ES modules (`openGallery` & `openVoiceRecorder`) and
 * binds every label, album, photo, speed bound, status bar, and JSON config
 * so users can edit anything live and export/copy the resulting config.
 */

import { openGallery, createDefaultGalleryAlbums, DEFAULT_GALLERY_WORDS } from './gallery/gallery.js';
import {
  openVoiceRecorder,
  createDefaultRecordings,
  DEFAULT_RECORDER_WORDS
} from './recorder/recorder.js';

const galleryMount = document.getElementById('galleryMount');
const recorderMount = document.getElementById('recorderMount');

const gallery = await openGallery(galleryMount, {
  albums: createDefaultGalleryAlbums(),
  openOn: 'albums',
  theme: 'dark',
  words: { ...DEFAULT_GALLERY_WORDS },
  on(name, detail) {
    console.log('[gallery]', name, detail);
  }
});

const recorder = await openVoiceRecorder(recorderMount, {
  recordings: createDefaultRecordings(),
  speedPreset: 'inception-30x', // Default Inception range: 30x slower (1/30) -> 1.0x
  initialDrawer: 'speed',
  words: { ...DEFAULT_RECORDER_WORDS },
  onSpeed(rate, p) {
    const curInp = document.getElementById('vrCurSpeed');
    if (curInp) curInp.value = String(Math.round(rate * 10000) / 10000);
    const slowInp = document.getElementById('vrSlowFactor');
    if (slowInp && rate > 0 && rate <= 1) slowInp.value = String(Math.round((1 / rate) * 10) / 10);
    console.log('[recorder] speed', { rate, p });
  }
});

window.gallery = gallery;
window.recorder = recorder;

/* ---------- Top Toolbar Mode & Editor Toggle ---------- */
const colGallery = document.getElementById('colGallery');
const colRecorder = document.getElementById('colRecorder');
const modeBtns = Array.from(document.querySelectorAll('[data-view-mode]'));
const themeBtns = Array.from(document.querySelectorAll('[data-phone-theme]'));
const editorPanel = document.getElementById('editorPanel');
const toggleEditorBtn = document.getElementById('toggleEditorBtn');

function applyPhoneTheme(theme) {
  const isLight = theme === 'light';
  themeBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.phoneTheme === theme));
  document.querySelectorAll('.galaxy-frame').forEach((f) => f.classList.toggle('is-light-phone', isLight));
  gallery.setTheme(theme);
  recorder.setTheme(theme);
  // Keep link targets aligned with active theme
  document.querySelectorAll('.studio-link').forEach((a) => {
    const base = a.getAttribute('href').split('?')[0];
    a.setAttribute('href', isLight ? `${base}?theme=light` : base);
  });
  if (!editorPanel.classList.contains('is-hidden')) renderEditorBody();
}

themeBtns.forEach((b) => b.addEventListener('click', () => applyPhoneTheme(b.dataset.phoneTheme)));

function applyViewMode(mode) {
  modeBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.viewMode === mode));
  colGallery.classList.toggle('is-hidden', mode === 'recorder');
  colRecorder.classList.toggle('is-hidden', mode === 'gallery');
}

modeBtns.forEach((b) => b.addEventListener('click', () => applyViewMode(b.dataset.viewMode)));

toggleEditorBtn.addEventListener('click', () => {
  const willOpen = editorPanel.classList.contains('is-hidden');
  editorPanel.classList.toggle('is-hidden', !willOpen);
  toggleEditorBtn.classList.toggle('is-active', willOpen);
  if (willOpen) renderEditorBody();
});

/* ---------- Live Editor Tabs ---------- */
let activeEditorTab = 'recorder'; // 'gallery' | 'recorder' | 'json'
let selectedAlbumIdx = 0;

const editorTabBtns = Array.from(document.querySelectorAll('[data-ed-tab]'));
const editorBody = document.getElementById('editorBody');
const editorPhotoUpload = document.getElementById('editorPhotoUpload');
const editorAudioUpload = document.getElementById('editorAudioUpload');

editorTabBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    activeEditorTab = btn.dataset.edTab;
    editorTabBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.edTab === activeEditorTab));
    renderEditorBody();
  });
});

/* Status Bar & Phone Preview Size */
const statusState = { time: '02:33', net: '5G', battery: '89' };
const frameSizeState = { w: 390, h: 844 };

function syncStatusBars() {
  document.querySelectorAll('.status-clock').forEach((el) => (el.textContent = statusState.time));
  document.querySelectorAll('.status-net').forEach((el) => (el.textContent = statusState.net));
  document.querySelectorAll('.battery-pill').forEach((el) => (el.textContent = statusState.battery));
}

function applyFrameSize(w, h) {
  frameSizeState.w = w;
  frameSizeState.h = h;
  document.querySelectorAll('.galaxy-frame').forEach((el) => {
    el.style.setProperty('--frame-w', `${w}px`);
    el.style.setProperty('--frame-h', `${h}px`);
  });
}

// On small viewports (phones/tablets), default to single-app mode & collapsed editor so the app fits cleanly
if (window.innerWidth < 860) {
  applyViewMode('gallery');
}
if (window.innerWidth < 1180) {
  editorPanel.classList.add('is-hidden');
  toggleEditorBtn.classList.remove('is-active');
}

function escapeAttr(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;');
}

/* ---------- Render Editor Body ---------- */
function renderEditorBody() {
  if (activeEditorTab === 'gallery') renderGalleryEditor();
  else if (activeEditorTab === 'recorder') renderRecorderEditor();
  else renderJsonEditor();
}

function renderGalleryEditor() {
  const gs = gallery.getState();
  if (selectedAlbumIdx >= gs.albums.length) selectedAlbumIdx = 0;
  const al = gs.albums[selectedAlbumIdx];

  editorBody.innerHTML = `
    <div class="ed-section">
      <h4 class="ed-section-title">Status Bar &amp; Theme</h4>
      <div class="ed-grid-3">
        <div class="ed-field"><label>Clock</label><input class="ed-input" id="sbTime" value="${escapeAttr(statusState.time)}" /></div>
        <div class="ed-field"><label>Signal</label><input class="ed-input" id="sbNet" value="${escapeAttr(statusState.net)}" /></div>
        <div class="ed-field"><label>Battery</label><input class="ed-input" id="sbBat" value="${escapeAttr(statusState.battery)}" /></div>
      </div>
      <div class="ed-field">
        <label>Gallery Theme</label>
        <select class="ed-select" id="gTheme">
          <option value="dark" ${gs.theme === 'dark' ? 'selected' : ''}>One UI 9 OLED Dark</option>
          <option value="light" ${gs.theme === 'light' ? 'selected' : ''}>One UI 9 Light</option>
        </select>
      </div>
    </div>

    <div class="ed-section">
      <h4 class="ed-section-title">Gallery Labels (Every Word Editable)</h4>
      <div class="ed-grid-2">
        <div class="ed-field"><label>Main Title</label><input class="ed-input" data-gword="title" value="${escapeAttr(gs.words.title)}" /></div>
        <div class="ed-field"><label>Essential Section</label><input class="ed-input" data-gword="essentialTitle" value="${escapeAttr(gs.words.essentialTitle)}" /></div>
        <div class="ed-field"><label>View All Link</label><input class="ed-input" data-gword="viewAll" value="${escapeAttr(gs.words.viewAll)}" /></div>
        <div class="ed-field"><label>Images Unit</label><input class="ed-input" data-gword="imagesUnit" value="${escapeAttr(gs.words.imagesUnit)}" /></div>
        <div class="ed-field"><label>Tab 1</label><input class="ed-input" data-gword="pictures" value="${escapeAttr(gs.words.pictures)}" /></div>
        <div class="ed-field"><label>Tab 2</label><input class="ed-input" data-gword="albums" value="${escapeAttr(gs.words.albums)}" /></div>
        <div class="ed-field"><label>Tab 3</label><input class="ed-input" data-gword="collections" value="${escapeAttr(gs.words.collections)}" /></div>
        <div class="ed-field"><label>Tab 4</label><input class="ed-input" data-gword="menu" value="${escapeAttr(gs.words.menu)}" /></div>
      </div>
    </div>

    <div class="ed-section">
      <h4 class="ed-section-title">
        <span>Edit Album</span>
        <button class="ed-chip" id="gAddAlbum">+ Add Album</button>
      </h4>
      <div class="ed-field">
        <label>Select Album (${gs.albums.length})</label>
        <select class="ed-select" id="gAlbumSelect">
          ${gs.albums.map((a, i) => `<option value="${i}" ${i === selectedAlbumIdx ? 'selected' : ''}>${escapeAttr(a.name)} (${a.displayCount})</option>`).join('')}
        </select>
      </div>
      ${
        al
          ? `
        <div class="ed-grid-2">
          <div class="ed-field"><label>Album Name</label><input class="ed-input" id="gAlName" value="${escapeAttr(al.name)}" /></div>
          <div class="ed-field"><label>Displayed Count</label><input class="ed-input" type="number" id="gAlCount" value="${al.displayCount}" /></div>
        </div>
        <div class="ed-checks">
          <label class="ed-check"><input type="checkbox" id="gAlEssential" ${al.essential ? 'checked' : ''} /> Stacked Essential</label>
          <label class="ed-check"><input type="checkbox" id="gAlDot" ${al.hasNewDot ? 'checked' : ''} /> Orange Dot</label>
          <label class="ed-check"><input type="checkbox" id="gAlRtl" ${al.rtl ? 'checked' : ''} /> RTL</label>
          <label class="ed-check"><input type="checkbox" id="gAlSplit" ${al.splitCovers ? 'checked' : ''} /> Split Cover</label>
          <label class="ed-check"><input type="checkbox" id="gAlCam" ${(al.badges || []).includes('camera') ? 'checked' : ''} /> Camera Icon</label>
          <label class="ed-check"><input type="checkbox" id="gAlCloud" ${(al.badges || []).includes('cloud') ? 'checked' : ''} /> Cloud Icon</label>
        </div>
        <div class="ed-btn-row" style="margin-bottom:12px;">
          <button class="ed-btn" id="gOpenSelectedAlbum">Open in Preview</button>
          <button class="ed-btn" id="gUploadPhotos">Upload Local Photos</button>
          <button class="ed-btn ed-btn-danger" id="gDeleteAlbum">Delete Album</button>
        </div>

        <h4 class="ed-section-title">Photos in "${escapeAttr(al.name)}" (${al.pictures.length})</h4>
        <p class="ed-hint">Edit any photo's URL or title directly, or upload images from your computer.</p>
        <div id="gPhotosList">
          ${al.pictures
            .slice(0, 10)
            .map(
              (p, pIdx) => `
            <div class="ed-photo-row">
              <img class="ed-photo-thumb" src="${escapeAttr(p.src)}" alt="" />
              <div class="ed-photo-fields">
                <input class="ed-input" data-pic-idx="${pIdx}" data-pic-field="title" value="${escapeAttr(p.title)}" placeholder="Title" />
                <input class="ed-input" data-pic-idx="${pIdx}" data-pic-field="src" value="${escapeAttr(p.src)}" placeholder="Image URL" />
              </div>
              <button class="ed-btn ed-btn-danger" data-del-pic="${pIdx}" style="padding:5px 8px;">×</button>
            </div>
          `
            )
            .join('')}
        </div>
      `
          : ''
      }
    </div>
  `;

  // Bind Status Bar
  const bindSB = (id, key) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => { statusState[key] = el.value; syncStatusBars(); });
  };
  bindSB('sbTime', 'time');
  bindSB('sbNet', 'net');
  bindSB('sbBat', 'battery');

  document.getElementById('gTheme').addEventListener('change', (e) => {
    gallery.setTheme(e.target.value);
    const frame = galleryMount.closest('.galaxy-frame');
    if (frame) frame.classList.toggle('is-light-phone', e.target.value === 'light');
  });

  editorBody.querySelectorAll('[data-gword]').forEach((inp) => {
    inp.addEventListener('input', () => gallery.setWords({ [inp.dataset.gword]: inp.value }));
  });

  document.getElementById('gAlbumSelect').addEventListener('change', (e) => {
    selectedAlbumIdx = Number(e.target.value);
    renderGalleryEditor();
  });

  document.getElementById('gAddAlbum').addEventListener('click', () => {
    const st = gallery.getState();
    const firstPic = (st.albums[0] && st.albums[0].pictures[0]) || { src: '' };
    st.albums.push({
      id: `album-${Date.now()}`,
      name: `New Album ${st.albums.length + 1}`,
      displayCount: 1,
      cover: 0,
      hasNewDot: true,
      pictures: [{ ...firstPic }]
    });
    gallery.setAlbums(st.albums);
    selectedAlbumIdx = st.albums.length - 1;
    renderGalleryEditor();
  });

  if (al) {
    const patchCurrent = () => {
      const badges = [];
      if (document.getElementById('gAlCam').checked) badges.push('camera');
      if (document.getElementById('gAlCloud').checked) badges.push('cloud');
      gallery.setAlbum(al.id, {
        name: document.getElementById('gAlName').value,
        displayCount: Number(document.getElementById('gAlCount').value) || 0,
        essential: document.getElementById('gAlEssential').checked,
        hasNewDot: document.getElementById('gAlDot').checked,
        rtl: document.getElementById('gAlRtl').checked,
        splitCovers: document.getElementById('gAlSplit').checked ? [0, 1] : null,
        badges
      });
    };

    ['gAlName', 'gAlCount'].forEach((id) => document.getElementById(id).addEventListener('input', patchCurrent));
    ['gAlEssential', 'gAlDot', 'gAlRtl', 'gAlSplit', 'gAlCam', 'gAlCloud'].forEach((id) =>
      document.getElementById(id).addEventListener('change', patchCurrent)
    );

    document.getElementById('gOpenSelectedAlbum').addEventListener('click', () => gallery.openAlbum(al.id));
    document.getElementById('gUploadPhotos').addEventListener('click', () => editorPhotoUpload.click());

    document.getElementById('gDeleteAlbum').addEventListener('click', () => {
      const st = gallery.getState();
      if (st.albums.length <= 1) return;
      st.albums.splice(selectedAlbumIdx, 1);
      selectedAlbumIdx = Math.max(0, selectedAlbumIdx - 1);
      gallery.setAlbums(st.albums);
      renderGalleryEditor();
    });

    editorBody.querySelectorAll('[data-pic-idx]').forEach((inp) => {
      inp.addEventListener('change', () => {
        const st = gallery.getState();
        const target = st.albums[selectedAlbumIdx];
        const idx = Number(inp.dataset.picIdx);
        if (!target || !target.pictures[idx]) return;
        target.pictures[idx][inp.dataset.picField] = inp.value;
        if (inp.dataset.picField === 'src') target.pictures[idx].full = inp.value;
        gallery.setPictures(target.id, target.pictures);
        renderGalleryEditor();
      });
    });

    editorBody.querySelectorAll('[data-del-pic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const st = gallery.getState();
        const target = st.albums[selectedAlbumIdx];
        target.pictures.splice(Number(btn.dataset.delPic), 1);
        gallery.setPictures(target.id, target.pictures);
        renderGalleryEditor();
      });
    });
  }
}

function renderRecorderEditor() {
  const rs = recorder.getState();

  editorBody.innerHTML = `
    <div class="ed-section">
      <h4 class="ed-section-title">Phone Size Preview (Responsive Test)</h4>
      <div class="ed-presets">
        <button class="ed-chip" data-frame-size="320,568">320×568 (Mini)</button>
        <button class="ed-chip" data-frame-size="360,740">360×740 (S25)</button>
        <button class="ed-chip" data-frame-size="390,844">390×844 (Std)</button>
        <button class="ed-chip" data-frame-size="412,915">412×915 (Ultra)</button>
        <button class="ed-chip" data-frame-size="344,882">344×882 (Flip Cover)</button>
        <button class="ed-chip" data-frame-size="600,760">600×760 (Fold)</button>
        <button class="ed-chip" data-frame-size="740,360">740×360 (Landscape)</button>
      </div>
    </div>

    <div class="ed-section">
      <h4 class="ed-section-title">Inception Speed Rates &amp; 1.0 Alignment</h4>
      <p class="ed-hint">Defaults to Vesper Inception (<strong>30× slower → 1.0x</strong>) with quick 20× / 40× slow-start presets and fully customizable min/max bounds. The <strong>1.0</strong> tick stays aligned under the 1.0x thumb center.</p>
      <div class="ed-presets">
        <button class="ed-chip" data-vr-preset="inception-30x">30× slower → 1.0x (Default)</button>
        <button class="ed-chip" data-vr-preset="inception-20x">20× slower → 1.0x</button>
        <button class="ed-chip" data-vr-preset="inception-40x">40× slower → 1.0x</button>
        <button class="ed-chip" data-vr-preset="samsung-stock">0.5x → 2.0x (Stock)</button>
      </div>
      <div class="ed-grid-2">
        <div class="ed-field"><label>Lowest Speed (min)</label><input class="ed-input" type="number" id="vrMinSpeed" step="0.005" min="0.01" max="4" value="${Math.round(rs.minSpeed * 10000) / 10000}" /></div>
        <div class="ed-field"><label>Highest Speed (max)</label><input class="ed-input" type="number" id="vrMaxSpeed" step="0.1" min="0.1" max="8" value="${Math.round(rs.maxSpeed * 1000) / 1000}" /></div>
        <div class="ed-field"><label>Current Speed (rate)</label><input class="ed-input" type="number" id="vrCurSpeed" step="0.005" value="${Math.round(rs.speed * 10000) / 10000}" /></div>
        <div class="ed-field">
          <label>Slider Curve</label>
          <select class="ed-select" id="vrCurve">
            <option value="auto" ${rs.speedCurve === 'auto' ? 'selected' : ''}>Auto (Log if &lt; 0.2x)</option>
            <option value="log" ${rs.speedCurve === 'log' ? 'selected' : ''}>Logarithmic (Smooth Slow)</option>
            <option value="linear" ${rs.speedCurve === 'linear' ? 'selected' : ''}>Linear (Samsung Stock)</option>
          </select>
        </div>
      </div>
      <div class="ed-grid-2">
        <div class="ed-field"><label>Quick Start N× Slower (e.g. 20, 30, 40)</label><input class="ed-input" type="number" id="vrSlowFactor" step="1" min="1" max="100" value="${Math.round((1 / Math.max(0.01, rs.minSpeed)) * 10) / 10}" /></div>
        <div class="ed-field"><label>Linear Step</label><input class="ed-input" type="number" id="vrStepSpeed" step="0.005" min="0.005" max="1" value="${rs.speedStep}" /></div>
      </div>
    </div>

    <div class="ed-section">
      <h4 class="ed-section-title">Recording Title &amp; Controls</h4>
      <div class="ed-field"><label>Recording Title</label><input class="ed-input" id="vrTitle" value="${escapeAttr(rs.title)}" /></div>
      <div class="ed-grid-2">
        <div class="ed-field"><label>Duration Label (blank = auto)</label><input class="ed-input" id="vrLen" placeholder="e.g. 00:08.6" value="${escapeAttr(rs.length || '')}" /></div>
        <div class="ed-field">
          <label>Skip Buttons</label>
          <select class="ed-select" id="vrSkip">
            <option value="auto" ${rs.skipSeconds === 'auto' ? 'selected' : ''}>Auto (1s / 5s)</option>
            <option value="1" ${rs.skipSeconds === 1 ? 'selected' : ''}>±1 sec</option>
            <option value="5" ${rs.skipSeconds === 5 ? 'selected' : ''}>±5 sec</option>
            <option value="10" ${rs.skipSeconds === 10 ? 'selected' : ''}>±10 sec</option>
            <option value="15" ${rs.skipSeconds === 15 ? 'selected' : ''}>±15 sec</option>
          </select>
        </div>
      </div>
      <div class="ed-grid-2">
        <div class="ed-field">
          <label>Recorder Theme</label>
          <select class="ed-select" id="vrTheme">
            <option value="dark" ${rs.theme === 'dark' ? 'selected' : ''}>One UI 9 OLED Dark</option>
            <option value="light" ${rs.theme === 'light' ? 'selected' : ''}>One UI 9 Light</option>
          </select>
        </div>
        <div class="ed-field">
          <label>Bottom Tray State</label>
          <select class="ed-select" id="vrDrawer">
            <option value="speed" ${rs.drawerMode === 'speed' ? 'selected' : ''}>Speed Slider</option>
            <option value="tools" ${rs.drawerMode === 'tools' ? 'selected' : ''}>4-Tool Pill</option>
            <option value="none" ${rs.drawerMode === 'none' ? 'selected' : ''}>Collapsed</option>
          </select>
        </div>
      </div>
      <div class="ed-checks" style="margin:2px 0 10px;">
        <label class="ed-check"><input type="checkbox" id="vrRtl" ${rs.rtl ? 'checked' : ''} /> RTL</label>
        <label class="ed-check"><input type="checkbox" id="vrEraser" ${rs.showAudioEraser ? 'checked' : ''} /> AI Orb</label>
      </div>
      <div class="ed-btn-row">
        <button class="ed-btn ed-btn-primary" id="vrUploadAudio">Load Audio File (.mp3 / .wav)</button>
      </div>
    </div>

    <div class="ed-section">
      <h4 class="ed-section-title">Voice Recorder Labels</h4>
      <div class="ed-grid-2">
        <div class="ed-field"><label>Bookmarks</label><input class="ed-input" data-vrword="bookmarks" value="${escapeAttr(rs.words.bookmarks)}" /></div>
        <div class="ed-field"><label>Repeat</label><input class="ed-input" data-vrword="repeat" value="${escapeAttr(rs.words.repeat)}" /></div>
        <div class="ed-field"><label>Skip silences</label><input class="ed-input" data-vrword="skipSilences" value="${escapeAttr(rs.words.skipSilences)}" /></div>
        <div class="ed-field"><label>Speed</label><input class="ed-input" data-vrword="speed" value="${escapeAttr(rs.words.speed)}" /></div>
      </div>
    </div>
  `;

  const applyRange = () => {
    const min = parseFloat(document.getElementById('vrMinSpeed').value);
    const max = parseFloat(document.getElementById('vrMaxSpeed').value);
    const step = parseFloat(document.getElementById('vrStepSpeed').value);
    const curve = document.getElementById('vrCurve').value;
    if (!Number.isNaN(min) && !Number.isNaN(max) && max > min) {
      recorder.setSpeedRange(min, max, !Number.isNaN(step) ? step : 0.005, curve);
      recorder.setDrawer('speed');
      document.getElementById('vrDrawer').value = 'speed';
      const cur = recorder.getState().speed;
      document.getElementById('vrCurSpeed').value = String(Math.round(cur * 10000) / 10000);
      document.getElementById('vrSlowFactor').value = String(Math.round((1 / Math.max(0.01, min)) * 10) / 10);
    }
  };

  ['vrMinSpeed', 'vrMaxSpeed', 'vrStepSpeed'].forEach((id) =>
    document.getElementById(id).addEventListener('input', applyRange)
  );
  document.getElementById('vrCurve').addEventListener('change', applyRange);

  document.getElementById('vrSlowFactor').addEventListener('input', (e) => {
    const factor = parseFloat(e.target.value);
    if (!Number.isNaN(factor) && factor >= 1) {
      const min = Math.max(0.01, 1 / factor);
      const max = Math.max(min + 0.05, parseFloat(document.getElementById('vrMaxSpeed').value) || 1.0);
      document.getElementById('vrMinSpeed').value = String(Math.round(min * 10000) / 10000);
      recorder.setSpeedRange(min, max, 0.005, document.getElementById('vrCurve').value);
      recorder.setSpeed(min);
      recorder.setDrawer('speed');
      document.getElementById('vrCurSpeed').value = String(Math.round(min * 10000) / 10000);
    }
  });

  document.getElementById('vrCurSpeed').addEventListener('input', (e) => {
    const v = parseFloat(e.target.value);
    if (!Number.isNaN(v)) recorder.setSpeed(v);
  });

  editorBody.querySelectorAll('[data-frame-size]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [w, h] = btn.dataset.frameSize.split(',').map(Number);
      applyFrameSize(w, h);
    });
  });

  editorBody.querySelectorAll('[data-vr-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      recorder.applySpeedPreset(btn.dataset.vrPreset);
      recorder.setDrawer('speed');
      renderRecorderEditor();
    });
  });

  document.getElementById('vrTitle').addEventListener('input', (e) => {
    recorder.setTitle(e.target.value, document.getElementById('vrRtl').checked);
  });
  document.getElementById('vrRtl').addEventListener('change', (e) => {
    recorder.setTitle(document.getElementById('vrTitle').value, e.target.checked);
  });
  document.getElementById('vrLen').addEventListener('input', (e) => recorder.setLength(e.target.value));
  document.getElementById('vrSkip').addEventListener('change', (e) => {
    recorder.setSkipSeconds(e.target.value === 'auto' ? 'auto' : Number(e.target.value));
  });
  document.getElementById('vrTheme').addEventListener('change', (e) => {
    recorder.setTheme(e.target.value);
    const frame = recorderMount.closest('.galaxy-frame');
    if (frame) frame.classList.toggle('is-light-phone', e.target.value === 'light');
  });
  document.getElementById('vrDrawer').addEventListener('change', (e) => recorder.setDrawer(e.target.value));
  document.getElementById('vrEraser').addEventListener('change', (e) => recorder.setShowAudioEraser(e.target.checked));
  document.getElementById('vrUploadAudio').addEventListener('click', () => editorAudioUpload.click());

  editorBody.querySelectorAll('[data-vrword]').forEach((inp) => {
    inp.addEventListener('input', () => recorder.setWords({ [inp.dataset.vrword]: inp.value }));
  });
}

function renderJsonEditor() {
  const payload = {
    gallery: gallery.getState(),
    recorder: recorder.getState()
  };

  editorBody.innerHTML = `
    <div class="ed-section">
      <h4 class="ed-section-title">Live Template Config JSON</h4>
      <p class="ed-hint">Edit the JSON directly and click <strong>Apply JSON</strong>, or copy it straight into your Vesper / host app.</p>
      <textarea class="ed-textarea" id="jsonArea">${escapeAttr(JSON.stringify(payload, null, 2))}</textarea>
      <div class="ed-btn-row">
        <button class="ed-btn ed-btn-primary" id="applyJsonBtn">Apply JSON</button>
        <button class="ed-btn" id="copyJsonBtn">Copy JSON</button>
        <button class="ed-btn ed-btn-danger" id="resetAllBtn">Reset Defaults</button>
      </div>
      <div id="jsonFeedback" class="ed-hint" style="margin-top:8px;color:#8be8b5;"></div>
    </div>
  `;

  const fb = document.getElementById('jsonFeedback');
  document.getElementById('applyJsonBtn').addEventListener('click', () => {
    try {
      const parsed = JSON.parse(document.getElementById('jsonArea').value);
      if (parsed.gallery) {
        if (parsed.gallery.words) gallery.setWords(parsed.gallery.words);
        if (parsed.gallery.theme) gallery.setTheme(parsed.gallery.theme);
        if (Array.isArray(parsed.gallery.albums)) gallery.setAlbums(parsed.gallery.albums);
      }
      if (parsed.recorder) {
        const r = parsed.recorder;
        if (r.theme) recorder.setTheme(r.theme);
        if (r.title != null) recorder.setTitle(r.title, r.rtl);
        if (r.length !== undefined) recorder.setLength(r.length);
        if (r.minSpeed != null && r.maxSpeed != null) recorder.setSpeedRange(r.minSpeed, r.maxSpeed, r.speedStep, r.speedCurve);
        if (r.speed != null) recorder.setSpeed(r.speed);
        if (r.drawerMode) recorder.setDrawer(r.drawerMode);
        if (r.skipSeconds != null) recorder.setSkipSeconds(r.skipSeconds);
        if (r.showAudioEraser != null) recorder.setShowAudioEraser(r.showAudioEraser);
        if (r.words) recorder.setWords(r.words);
      }
      fb.style.color = '#8be8b5';
      fb.textContent = 'Applied JSON config to both apps.';
    } catch (err) {
      fb.style.color = '#ff8e8e';
      fb.textContent = `Invalid JSON: ${err.message}`;
    }
  });

  document.getElementById('copyJsonBtn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(document.getElementById('jsonArea').value);
      fb.style.color = '#8be8b5';
      fb.textContent = 'Copied config JSON to clipboard.';
    } catch (_) {
      fb.textContent = 'Select and copy the JSON above.';
    }
  });

  document.getElementById('resetAllBtn').addEventListener('click', () => {
    gallery.setWords({ ...DEFAULT_GALLERY_WORDS });
    gallery.setTheme('dark');
    gallery.setAlbums(createDefaultGalleryAlbums());
    recorder.setWords({ ...DEFAULT_RECORDER_WORDS });
    recorder.applySpeedPreset('inception-30x');
    recorder.setSkipSeconds('auto');
    recorder.setShowAudioEraser(true);
    recorder.setDrawer('speed');
    renderJsonEditor();
  });
}

/* ---------- Hidden Local File Inputs ---------- */
editorPhotoUpload.addEventListener('change', (e) => {
  const files = Array.from(e.target.files || []);
  if (!files.length) return;
  const st = gallery.getState();
  const target = st.albums[selectedAlbumIdx];
  if (!target) return;
  files.forEach((f) => {
    const url = URL.createObjectURL(f);
    target.pictures.unshift({ src: url, full: url, title: f.name.replace(/\.[^.]+$/, ''), favourite: false });
    target.displayCount++;
  });
  gallery.setAlbum(target.id, { displayCount: target.displayCount, pictures: target.pictures });
  renderGalleryEditor();
  e.target.value = '';
});

editorAudioUpload.addEventListener('change', async (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  await recorder.loadAudioFile(file);
  renderRecorderEditor();
  e.target.value = '';
});

// Render initial editor body so it's ready right away
renderEditorBody();
