/**
 * ============================================================================
 * Samsung Gallery (One UI 9) — Drop-In ES Module
 * ============================================================================
 * Zero dependencies, zero build step. Auto-loads sibling `gallery.css`.
 *
 * Host API (modeled after Vesper UI/UX):
 *   import { openGallery, DEFAULT_GALLERY_ALBUMS } from './gallery/gallery.js';
 *
 *   const gallery = await openGallery(container, {
 *     albums: [...],
 *     openOn: 'albums',           // 'albums' | 'pictures' | 'collections' | 'menu'
 *     theme: 'dark',              // 'dark' | 'light' | 'auto'
 *     top: 'clean',               // 'clean' | 'clock'
 *     words: { title: 'Albums', ... },
 *     on: (name, detail) => {},   // 'screen' | 'photo' | 'photo-close' | 'favourite'
 *     onExit: () => {}
 *   });
 *
 * Returned methods:
 *   root, current(), inView(), setPictures(id, pictures), setAlbum(id, patch),
 *   setAlbums(albums), setWords(words), openAlbum(id), closeAlbum(),
 *   openPhoto(index), closePhoto(), setTab(tab), getState(), exit()
 */

/* ==========================================================================
   CUSTOMIZE: SVG Icon Set
   Swap any SVG string below to replace toolbar, navigation, badge, or
   lightbox icons across the Gallery app.
   ========================================================================== */
const ICONS = {
  plus: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
  search: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.8" cy="10.8" r="6.8"/><path d="M16 16l4.4 4.4"/></svg>`,
  more: `<svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5.5" r="1.65"/><circle cx="12" cy="12" r="1.65"/><circle cx="12" cy="18.5" r="1.65"/></svg>`,
  back: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.8 5.2L8 12l6.8 6.8"/></svg>`,
  scrollTop: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 7.5h11"/><path d="M6.5 16l5.5-5.5 5.5 5.5"/></svg>`,
  cloudOff: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 7.2A5.5 5.5 0 0 1 17.8 10h.7a3.5 3.5 0 0 1 2.2 6.2"/><path d="M16.5 18H6.5a4 4 0 0 1-.8-7.9"/><path d="M3.5 3.5l17 17"/></svg>`,
  camera: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M9.4 4.5L7.8 6.5H5a2.5 2.5 0 0 0-2.5 2.5v8.5A2.5 2.5 0 0 0 5 20h14a2.5 2.5 0 0 0 2.5-2.5V9A2.5 2.5 0 0 0 19 6.5h-2.8l-1.6-2H9.4zm2.6 4.8a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.4zm0 2a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4z"/></svg>`,
  cloud: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.5 18.5H6.8a4.3 4.3 0 0 1-.6-8.56A5.8 5.8 0 0 1 17.4 8.6a4.2 4.2 0 0 1 1.1 9.9z"/></svg>`,
  navPictures: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="3.2"/><circle cx="8.5" cy="9.5" r="1.4" fill="currentColor" stroke="none"/><path d="M4.5 16.5l4.4-4.2a1.3 1.3 0 0 1 1.8 0l2.4 2.3 2.5-2.4a1.3 1.3 0 0 1 1.8 0l2.1 2"/></svg>`,
  navAlbums: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3.5" width="16" height="17" rx="3"/><path d="M8.5 3.5v17"/><path d="M12.5 8h4"/></svg>`,
  navAlbumsFilled: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M7 3.5h10a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-11a3 3 0 0 1 3-3zm2.3 1.8a.9.9 0 0 0-.9.9v11.6a.9.9 0 1 0 1.8 0V6.2a.9.9 0 0 0-.9-.9zm3.4 2.5a.9.9 0 0 0 0 1.8h3.2a.9.9 0 1 0 0-1.8h-3.2z"/></svg>`,
  navCollections: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="3.2"/><path d="M9.5 4v6.5l2.5-1.8 2.5 1.8V4"/></svg>`,
  navMenu: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4.5 7h15M4.5 12h15M4.5 17h15"/></svg>`,
  heart: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.2s-7.4-4.7-9.2-9.1C1.5 7.9 3.6 4.5 7.1 4.5c2 0 3.7 1.1 4.9 2.7 1.2-1.6 2.9-2.7 4.9-2.7 3.5 0 5.6 3.4 4.3 6.6-1.8 4.4-9.2 9.1-9.2 9.1z"/></svg>`,
  heartFilled: `<svg width="22" height="22" viewBox="0 0 24 24" fill="#ff5b6e"><path d="M12 20.5s-7.6-4.8-9.4-9.3C1.2 7.8 3.5 4.2 7.1 4.2c2.1 0 3.8 1.1 4.9 2.8 1.1-1.7 2.8-2.8 4.9-2.8 3.6 0 5.9 3.6 4.5 7-1.8 4.5-9.4 9.3-9.4 9.3z"/></svg>`,
  edit: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M15.8 4.4l3.8 3.8L8.4 19.4 4 20l.6-4.4L15.8 4.4z"/></svg>`,
  ai: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M11.2 3.2c.25-.7 1.25-.7 1.5 0l1.15 3.35a3.5 3.5 0 0 0 2.15 2.15l3.35 1.15c.7.25.7 1.25 0 1.5l-3.35 1.15a3.5 3.5 0 0 0-2.15 2.15l-1.15 3.35c-.25.7-1.25.7-1.5 0l-1.15-3.35a3.5 3.5 0 0 0-2.15-2.15L4.55 11.35c-.7-.25-.7-1.25 0-1.5L7.9 8.7a3.5 3.5 0 0 0 2.15-2.15L11.2 3.2z"/><path d="M18.3 15.2c.12-.34.6-.34.72 0l.45 1.3a1.4 1.4 0 0 0 .85.85l1.3.45c.34.12.34.6 0 .72l-1.3.45a1.4 1.4 0 0 0-.85.85l-.45 1.3c-.12.34-.6.34-.72 0l-.45-1.3a1.4 1.4 0 0 0-.85-.85l-1.3-.45c-.34-.12-.34-.6 0-.72l1.3-.45a1.4 1.4 0 0 0 .85-.85l.45-1.3z" opacity="0.88"/></svg>`,
  share: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="17.5" cy="5.5" r="2.3"/><circle cx="6.5" cy="12" r="2.3"/><circle cx="17.5" cy="18.5" r="2.3"/><path d="M8.6 10.8l6.8-4.1M8.6 13.2l6.8 4.1"/></svg>`,
  trash: `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 7h15M9.5 7V5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 5v2"/><path d="M6.5 7l.8 12a2 2 0 0 0 2 1.8h5.4a2 2 0 0 0 2-1.8L17.5 7"/></svg>`,
  info: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5"/><circle cx="12" cy="8" r="0.9" fill="currentColor" stroke="none"/></svg>`,
  rotate: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12a7.5 7.5 0 0 1 12.7-5.4L19.5 9"/><path d="M19.5 4.8V9h-4.2"/><path d="M19.5 12a7.5 7.5 0 0 1-12.7 5.4L4.5 15"/><path d="M4.5 19.2V15h4.2"/></svg>`,
  upload: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4.5M7.5 9L12 4.5 16.5 9"/><path d="M4.5 16.5v2a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-2"/></svg>`
};

/* ---------- Built-in Offline Canvas Fallback ---------- */
const fallbackCache = new Map();
function makeFallbackDataURL(seedStr = 'landscape') {
  if (fallbackCache.has(seedStr)) return fallbackCache.get(seedStr);
  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) hash = (hash * 31 + seedStr.charCodeAt(i)) | 0;
  const h = Math.abs(hash) % 360;
  const c = document.createElement('canvas');
  c.width = 400;
  c.height = 400;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 400);
  g.addColorStop(0, `hsl(${h}, 48%, 38%)`);
  g.addColorStop(0.58, `hsl(${(h + 24) % 360}, 42%, 58%)`);
  g.addColorStop(1, `hsl(${(h + 180) % 360}, 32%, 22%)`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 400, 400);
  ctx.fillStyle = `hsla(${(h + 160) % 360}, 28%, 18%, 0.72)`;
  ctx.beginPath();
  ctx.moveTo(0, 265);
  ctx.lineTo(120, 170);
  ctx.lineTo(245, 235);
  ctx.lineTo(350, 155);
  ctx.lineTo(400, 200);
  ctx.lineTo(400, 400);
  ctx.lineTo(0, 400);
  ctx.closePath();
  ctx.fill();
  const url = c.toDataURL('image/jpeg', 0.84);
  fallbackCache.set(seedStr, url);
  return url;
}

/* ---------- Auto-Load Sibling Stylesheet ---------- */
function ensureStylesheet() {
  const existing = document.querySelector('link[data-mod="oneui-gallery"]');
  if (existing) return Promise.resolve();
  return new Promise((resolve) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.dataset.mod = 'oneui-gallery';
    link.href = new URL('./gallery.css', import.meta.url).href;
    link.onload = () => resolve();
    link.onerror = () => resolve();
    document.head.appendChild(link);
  });
}

/* ==========================================================================
   CUSTOMIZE: Default UI Text Labels (`DEFAULT_GALLERY_WORDS`)
   Override any of these when calling `openGallery(el, { words: { ... } })`
   or at runtime with `gallery.setWords({ ... })`.
   ========================================================================== */
export const DEFAULT_GALLERY_WORDS = {
  title: 'Albums',                       // Main collapsible header title
  essentialTitle: 'Essential albums',    // Section heading above stacked cards
  viewAll: 'View all',                   // Right-side link opening all albums
  allAlbums: 'All albums',               // Header title on the "View all" screen
  pictures: 'Pictures',                  // Bottom nav tab 1 label
  albums: 'Albums',                      // Bottom nav tab 2 label
  collections: 'Collections',            // Bottom nav tab 3 label
  menu: 'Menu',                          // Bottom nav tab 4 label
  imagesUnit: 'images',                  // Unit shown under album hero title (e.g. "39 images")
  searchPlaceholder: 'Search albums or photos...'
};

/* ==========================================================================
   CUSTOMIZE: Sample Photo Catalog (`SAMPLE_PHOTOS`)
   Replace `src` (grid thumbnail) and optional `full` (lightbox image) with
   your own local image paths or remote URLs.
   ========================================================================== */
const SAMPLE_PHOTOS = [
  { src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80', title: 'Alpine Lake', favourite: true },
  { src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80', title: 'Mountain Road', favourite: false },
  { src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80', title: 'Coastal Sunset', favourite: true },
  { src: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=900&q=80', title: 'Desert Dunes', favourite: false },
  { src: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=80', title: 'Old Town Square', favourite: true },
  { src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80', title: 'Sunlit Forest', favourite: false },
  { src: 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?auto=format&fit=crop&w=900&q=80', title: 'Lavender Field', favourite: true },
  { src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80', title: 'Wooden Pier', favourite: true },
  { src: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=900&q=80', title: 'Timber Cabin', favourite: false },
  { src: 'https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&w=900&q=80', title: 'Hot Air Balloons', favourite: true },
  { src: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=900&q=80', title: 'Vintage Bicycle', favourite: false },
  { src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80', title: 'Valley River', favourite: false },
  { src: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=900&q=80', title: 'Skyline Sunset', favourite: true },
  { src: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=900&q=80', title: 'Monstera Leaves', favourite: false },
  { src: 'https://images.unsplash.com/photo-1476820865390-c52aeebb9891?auto=format&fit=crop&w=900&q=80', title: 'Autumn Path', favourite: true },
  { src: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80', title: 'Lighthouse Coast', favourite: false },
  { src: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=80', title: 'Tulip Meadow', favourite: true },
  { src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80', title: 'Latte Art', favourite: false },
  { src: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=900&q=80', title: 'Golden Gate', favourite: true },
  { src: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=900&q=80', title: 'Forest Waterfall', favourite: true },
  { src: 'https://images.unsplash.com/photo-1470509037663-253afd7f0f51?auto=format&fit=crop&w=900&q=80', title: 'Sunflowers', favourite: false },
  { src: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=900&q=80', title: 'Park Bench', favourite: false },
  { src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80', title: 'Coffee Shop', favourite: false },
  { src: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80', title: 'Minimal Desk', favourite: false },
  { src: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80', title: 'Night Peaks', favourite: true },
  { src: 'https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?auto=format&fit=crop&w=900&q=80', title: 'Clouds Sky', favourite: false }
];

/* ==========================================================================
   CUSTOMIZE: Default Albums (`createDefaultGalleryAlbums`)
   Each album object supports:
     - id:           unique string identifier (used in callbacks & `setPictures`)
     - name:         displayed album title
     - essential:    true -> renders in the top 2-column stacked-thumbnail row
     - cardTint:     'warm' | 'deep' (background tint for essential cards)
     - displayCount: number displayed under the album title
     - cover:        index into `pictures` used for the album cover & blurred hero
     - splitCovers:  optional [idxA, idxB] for a 2-photo vertical split cover
     - badges:       optional array containing 'camera' and/or 'cloud'
     - hasNewDot:    true -> displays the small orange unread dot next to the title
     - rtl:          true -> renders the album name right-to-left
     - pictures:     array of URLs or `{ src, full, title, favourite }` objects
   ========================================================================== */
export function createDefaultGalleryAlbums() {
  const clone = (list) => list.map((p) => ({ ...p }));
  return [
    {
      id: 'recent',
      name: 'Recent',
      essential: true,
      cardTint: 'warm',
      displayCount: 6484,
      cover: 0,
      pictures: clone(SAMPLE_PHOTOS)
    },
    {
      id: 'favourites',
      name: 'Favourites',
      essential: true,
      cardTint: 'deep',
      displayCount: 121,
      cover: 0,
      pictures: clone([SAMPLE_PHOTOS[2], ...SAMPLE_PHOTOS.filter((p) => p.favourite && p !== SAMPLE_PHOTOS[2])])
    },
    {
      id: 'camera',
      name: 'Camera',
      displayCount: 2444,
      cover: 0,
      badges: ['camera', 'cloud'],
      hasNewDot: true,
      pictures: clone([SAMPLE_PHOTOS[1], ...SAMPLE_PHOTOS.slice(15, 21), ...SAMPLE_PHOTOS.slice(0, 12)])
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      displayCount: 71,
      cover: 0,
      splitCovers: [0, 1],
      badges: [],
      hasNewDot: false,
      pictures: clone([SAMPLE_PHOTOS[21], SAMPLE_PHOTOS[17], ...SAMPLE_PHOTOS.slice(3, 14)])
    },
    {
      id: 'download',
      name: 'Download',
      displayCount: 103,
      cover: 0,
      badges: [],
      hasNewDot: false,
      pictures: clone([SAMPLE_PHOTOS[22], ...SAMPLE_PHOTOS.slice(4, 16)])
    },
    {
      id: 'quick-share',
      name: 'Quick Share',
      displayCount: 33,
      cover: 0,
      splitCovers: [0, 1],
      badges: [],
      hasNewDot: false,
      pictures: clone([SAMPLE_PHOTOS[23], SAMPLE_PHOTOS[24], ...SAMPLE_PHOTOS.slice(6, 15)])
    },
    {
      id: 'travel',
      name: 'Travel',
      displayCount: 39,
      cover: 0,
      badges: [],
      hasNewDot: false,
      pictures: clone(SAMPLE_PHOTOS.slice(0, 21))
    },
    {
      id: 'screenshots',
      name: 'Screenshots',
      displayCount: 339,
      cover: 0,
      badges: [],
      hasNewDot: true,
      pictures: clone([SAMPLE_PHOTOS[25], ...SAMPLE_PHOTOS.slice(10, 22)])
    },
    {
      id: 'screen-recordings',
      name: 'Screen recordings',
      displayCount: 69,
      cover: 0,
      badges: [],
      hasNewDot: false,
      pictures: clone([SAMPLE_PHOTOS[12], ...SAMPLE_PHOTOS.slice(0, 12)])
    },
    {
      id: 'europe-trip',
      name: 'Europe Trip',
      displayCount: 357,
      cover: 0,
      badges: [],
      hasNewDot: false,
      pictures: clone([SAMPLE_PHOTOS[4], ...SAMPLE_PHOTOS.slice(5, 18)])
    }
  ];
}

function normalizePicture(item, idx) {
  if (typeof item === 'string') {
    return { src: item, full: item, title: `Photo ${idx + 1}`, favourite: false };
  }
  return {
    src: item.src,
    full: item.full || item.src,
    title: item.title || `Photo ${idx + 1}`,
    favourite: !!item.favourite
  };
}

function normalizeAlbum(al, idx) {
  const pics = (al.pictures || []).map((p, i) => normalizePicture(p, i));
  return {
    id: al.id || `album-${idx}`,
    name: al.name || `Album ${idx + 1}`,
    essential: !!al.essential,
    cardTint: al.cardTint || 'warm',
    displayCount: al.displayCount != null ? al.displayCount : pics.length,
    cover: typeof al.cover === 'number' ? al.cover : 0,
    splitCovers: Array.isArray(al.splitCovers) ? [...al.splitCovers] : null,
    badges: Array.isArray(al.badges) ? [...al.badges] : [],
    hasNewDot: !!al.hasNewDot,
    rtl: !!al.rtl,
    pictures: pics
  };
}

/* ---------- Main Factory: openGallery(container, options) ---------- */
export async function openGallery(container, options = {}) {
  await ensureStylesheet();

  const isBody = container === document.body;
  const prevSbar = document.documentElement.style.getPropertyValue('--sbar');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const prevThemeColor = themeMeta ? themeMeta.getAttribute('content') : null;

  let words = { ...DEFAULT_GALLERY_WORDS, ...(options.words || {}) };
  let albums = (options.albums && options.albums.length
    ? options.albums
    : createDefaultGalleryAlbums()
  ).map(normalizeAlbum);

  const emit = (name, detail) => {
    if (typeof options.on === 'function') {
      try {
        options.on(name, detail);
      } catch (err) {
        console.error('[openGallery] callback error:', err);
      }
    }
  };

  const resolveTheme = (pref) => {
    if (pref === 'light' || pref === 'dark') return pref;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  };

  const state = {
    theme: resolveTheme(options.theme || 'dark'),
    activeTab: options.openOn || 'albums',
    viewAllOpen: false,
    activeAlbumId: null,
    lightboxOpen: false,
    lightboxAlbumId: null,
    lightboxPhotos: [],
    lightboxIndex: 0,
    lightboxChromeHidden: false,
    lightboxZoomed: false,
    searchQuery: '',
    searchOpen: false
  };

  // Status bar color helper
  const syncStatusBar = () => {
    if (!isBody) return;
    const bg = state.theme === 'light' ? '#f6f7fa' : '#000000';
    document.documentElement.style.setProperty('--sbar', bg);
    if (themeMeta) themeMeta.setAttribute('content', bg);
  };
  syncStatusBar();

  // Build Root Element
  const root = document.createElement('div');
  root.className = `og-root${isBody ? ' og-fixed' : ''}`;
  root.dataset.theme = state.theme;
  root.innerHTML = `
    <input type="file" accept="image/*" multiple class="og-file-input" style="display:none" />

    <!-- Screen 1: Main Tabs (Albums / Pictures / Collections / Menu) -->
    <section class="og-screen og-main-screen">
      <div class="og-search-bar og-glass-pill">
        <button class="og-icon-btn" data-og="close-search" aria-label="Close search">${ICONS.back}</button>
        <input type="text" class="og-search-input" />
      </div>

      <div class="og-scroll og-no-scroll og-main-scroll"></div>

      <button class="og-glass-circle og-scroll-top og-main-top" aria-label="Scroll to top">${ICONS.scrollTop}</button>

      <div class="og-nav-wrap">
        <nav class="og-nav og-glass-pill" aria-label="Gallery navigation">
          <button class="og-nav-item" data-tab="pictures"><span class="og-nav-ic">${ICONS.navPictures}</span><span class="og-nav-label" data-w="pictures"></span></button>
          <button class="og-nav-item" data-tab="albums"><span class="og-nav-ic">${ICONS.navAlbumsFilled}</span><span class="og-nav-label" data-w="albums"></span></button>
          <button class="og-nav-item" data-tab="collections"><span class="og-nav-ic">${ICONS.navCollections}</span><span class="og-nav-label" data-w="collections"></span></button>
          <button class="og-nav-item" data-tab="menu"><span class="og-nav-ic">${ICONS.navMenu}</span><span class="og-nav-label" data-w="menu"></span></button>
        </nav>
      </div>
    </section>

    <!-- Screen 2: View All Albums -->
    <section class="og-screen og-viewall-screen og-hidden-right">
      <header class="og-sub-topbar">
        <div class="og-sub-left">
          <button class="og-glass-circle" data-og="close-view-all" aria-label="Back">${ICONS.back}</button>
          <div class="og-sub-heading">
            <strong data-w="allAlbums"></strong>
            <span class="og-viewall-count"></span>
          </div>
        </div>
        <div class="og-action-cluster og-always-glass">
          <button class="og-icon-btn" data-og="create-album" aria-label="Create album">${ICONS.plus}</button>
          <button class="og-icon-btn" data-og="open-search" aria-label="Search">${ICONS.search}</button>
          <button class="og-icon-btn" data-og="open-menu" aria-label="More">${ICONS.more}</button>
        </div>
      </header>
      <div class="og-scroll og-no-scroll og-viewall-scroll"></div>
    </section>

    <!-- Screen 3: Album Detail (Blurred Hero + Clean 3-Column Grid) -->
    <section class="og-screen og-detail-screen og-hidden-right">
      <header class="og-sub-topbar">
        <button class="og-glass-circle" data-og="close-album" aria-label="Back">${ICONS.back}</button>
        <div class="og-action-cluster og-always-glass">
          <button class="og-icon-btn" data-og="cloud-sync" aria-label="Cloud sync">${ICONS.cloudOff}</button>
          <button class="og-icon-btn" data-og="import-photos" aria-label="Import photos">${ICONS.search}</button>
          <button class="og-icon-btn" data-og="album-more" aria-label="More">${ICONS.more}</button>
        </div>
      </header>
      <div class="og-scroll og-no-scroll og-detail-scroll"></div>
      <div class="og-fast-rail"><div class="og-fast-thumb"></div></div>
      <button class="og-glass-circle og-scroll-top og-detail-top" aria-label="Scroll to top">${ICONS.scrollTop}</button>
    </section>

    <!-- Screen 4: Fullscreen Lightbox -->
    <section class="og-lightbox" aria-hidden="true">
      <header class="og-lb-topbar">
        <button class="og-glass-circle" data-og="close-lb" aria-label="Back">${ICONS.back}</button>
        <div class="og-action-cluster og-always-glass">
          <button class="og-icon-btn" data-og="lb-zoom" aria-label="Zoom">${ICONS.rotate}</button>
          <button class="og-icon-btn" data-og="lb-info" aria-label="Info">${ICONS.info}</button>
          <button class="og-icon-btn" data-og="lb-more" aria-label="More">${ICONS.more}</button>
        </div>
      </header>
      <div class="og-lb-stage"><div class="og-lb-track"></div></div>
      <div class="og-lb-bottom">
        <div class="og-filmstrip og-no-scroll"></div>
        <div class="og-lb-actions og-glass-pill">
          <button class="og-lb-btn" data-og="lb-fav" aria-label="Favourite">${ICONS.heart}</button>
          <button class="og-lb-btn" data-og="lb-edit" aria-label="Edit">${ICONS.edit}</button>
          <button class="og-lb-btn og-ai" data-og="lb-ai" aria-label="Galaxy AI">${ICONS.ai}</button>
          <button class="og-lb-btn" data-og="lb-share" aria-label="Share">${ICONS.share}</button>
          <button class="og-lb-btn" data-og="lb-delete" aria-label="Delete">${ICONS.trash}</button>
        </div>
      </div>
    </section>

    <div class="og-modal-backdrop"><div class="og-modal-sheet"></div></div>
    <div class="og-toast"></div>
  `;

  container.appendChild(root);

  const $ = (sel) => root.querySelector(sel);
  const els = {
    fileInput: $('.og-file-input'),
    mainScreen: $('.og-main-screen'),
    mainScroll: $('.og-main-scroll'),
    mainTopBtn: $('.og-main-top'),
    searchBar: $('.og-search-bar'),
    searchInput: $('.og-search-input'),
    navItems: Array.from(root.querySelectorAll('.og-nav-item')),
    viewAllScreen: $('.og-viewall-screen'),
    viewAllScroll: $('.og-viewall-scroll'),
    viewAllCount: $('.og-viewall-count'),
    detailScreen: $('.og-detail-screen'),
    detailScroll: $('.og-detail-scroll'),
    detailTopBtn: $('.og-detail-top'),
    fastRail: $('.og-fast-rail'),
    fastThumb: $('.og-fast-thumb'),
    lb: $('.og-lightbox'),
    lbStage: $('.og-lb-stage'),
    lbTrack: $('.og-lb-track'),
    lbFilm: $('.og-filmstrip'),
    lbFavBtn: $('[data-og="lb-fav"]'),
    modalBg: $('.og-modal-backdrop'),
    modalSheet: $('.og-modal-sheet'),
    toast: $('.og-toast')
  };

  let scrollTimer = null;
  let toastTimer = null;

  const toast = (msg) => {
    els.toast.textContent = msg;
    els.toast.classList.add('og-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('og-visible'), 2000);
  };

  const attachFallbacks = (scopeEl) => {
    scopeEl.querySelectorAll('img[data-fb]').forEach((img) => {
      img.onerror = () => {
        if (img.dataset.fbDone) return;
        img.dataset.fbDone = '1';
        img.src = makeFallbackDataURL(img.dataset.fb || 'pic');
      };
    });
  };

  const getAlbumById = (id) => albums.find((a) => a.id === id);

  const getPicturesTabList = () => {
    if (options.picturesAlbum) {
      const a = getAlbumById(options.picturesAlbum);
      if (a) return a.pictures;
    }
    const recent = getAlbumById('recent') || albums[0];
    return recent ? recent.pictures : [];
  };

  const currentScreenName = () => {
    if (state.activeAlbumId) return 'album';
    if (state.viewAllOpen) return 'view-all';
    return state.activeTab;
  };

  const syncWordsDOM = () => {
    root.querySelectorAll('[data-w]').forEach((el) => {
      const key = el.dataset.w;
      if (words[key] != null) el.textContent = words[key];
    });
    els.searchInput.placeholder = words.searchPlaceholder;
  };

  /* ---------- Card HTML Builders ---------- */
  const buildEssentialCard = (al) => {
    const coverPic = al.pictures[al.cover] || al.pictures[0] || { src: '', title: al.name };
    return `
      <article class="og-essential-card ${al.cardTint === 'deep' ? 'og-tint-deep' : ''}" data-open-album="${al.id}">
        <div class="og-stack">
          <div class="og-stack-layer og-back"></div>
          <div class="og-stack-layer og-mid"></div>
          <img class="og-stack-cover" src="${coverPic.src}" data-fb="${al.id}" alt="${al.name}" loading="lazy" />
        </div>
        <h3 class="og-essential-name" ${al.rtl ? 'dir="rtl"' : ''}>${al.name}</h3>
        <span class="og-essential-count">${al.displayCount}</span>
      </article>
    `;
  };

  const buildStandardCard = (al) => {
    const isSplit = Array.isArray(al.splitCovers) && al.splitCovers.length >= 2 && al.pictures.length >= 2;
    const coverImgs = isSplit
      ? al.splitCovers.slice(0, 2).map((i) => al.pictures[i] || al.pictures[0])
      : [al.pictures[al.cover] || al.pictures[0] || { src: '', title: al.name }];
    const badgesHTML = (al.badges || [])
      .map((b) => (b === 'camera' ? ICONS.camera : b === 'cloud' ? ICONS.cloud : ''))
      .join('');

    return `
      <article class="og-album-card" data-open-album="${al.id}">
        <div class="og-album-media ${isSplit ? 'og-split' : ''}">
          ${coverImgs.map((p, i) => `<img src="${p.src}" data-fb="${al.id}-${i}" alt="${al.name}" loading="lazy" />`).join('')}
        </div>
        <div class="og-album-scrim"></div>
        ${badgesHTML ? `<div class="og-album-badges">${badgesHTML}</div>` : ''}
        <div class="og-album-meta">
          <div class="og-album-title-row">
            <span class="og-album-title" ${al.rtl ? 'dir="rtl"' : ''}>${al.name}</span>
            ${al.hasNewDot ? '<span class="og-new-dot" aria-label="New"></span>' : ''}
          </div>
          <span class="og-album-count">${al.displayCount}</span>
        </div>
      </article>
    `;
  };

  const buildPhotoTile = (pic, index) => `
    <div class="og-tile" data-photo-idx="${index}">
      <img src="${pic.src}" data-fb="${pic.title || index}" alt="${pic.title || ''}" loading="lazy" />
      ${pic.favourite ? '<span class="og-tile-fav" aria-hidden="true">♥</span>' : ''}
    </div>
  `;

  const buildStickyActionsHTML = () => `
    <div class="og-sticky-actions">
      <div class="og-action-cluster og-main-actions">
        <button class="og-icon-btn" data-og="create-album" aria-label="Create album">${ICONS.plus}</button>
        <button class="og-icon-btn" data-og="open-search" aria-label="Search">${ICONS.search}</button>
        <button class="og-icon-btn" data-og="open-menu" aria-label="More">${ICONS.more}</button>
      </div>
    </div>
  `;

  /* ---------- Screen Renderers ---------- */
  const renderMainTab = () => {
    syncWordsDOM();
    const tab = state.activeTab;

    els.navItems.forEach((btn) => {
      const active = btn.dataset.tab === tab;
      btn.classList.toggle('og-active', active);
      if (btn.dataset.tab === 'albums') {
        btn.querySelector('.og-nav-ic').innerHTML = active ? ICONS.navAlbumsFilled : ICONS.navAlbums;
      }
    });

    els.mainScroll.scrollTop = 0;
    els.mainTopBtn.classList.remove('og-visible');

    if (tab === 'albums') {
      const q = state.searchQuery.trim().toLowerCase();
      const ess = albums.filter((a) => a.essential && (!q || a.name.toLowerCase().includes(q)));
      const std = albums.filter((a) => !a.essential && (!q || a.name.toLowerCase().includes(q)));

      els.mainScroll.innerHTML = `
        <div class="og-hero-header">
          <h1 class="og-hero-title">${words.title}</h1>
        </div>
        ${buildStickyActionsHTML()}
        <div class="og-content">
          ${
            ess.length
              ? `
            <div class="og-section-row">
              <span class="og-section-title">${words.essentialTitle}</span>
              <button class="og-view-all-btn" data-og="open-view-all">${words.viewAll}</button>
            </div>
            <div class="og-albums-grid">
              ${ess.map(buildEssentialCard).join('')}
            </div>
          `
              : ''
          }
          <div class="og-albums-grid">
            ${std.map(buildStandardCard).join('')}
          </div>
        </div>
      `;
    } else if (tab === 'pictures') {
      const list = getPicturesTabList();
      els.mainScroll.innerHTML = `
        <div class="og-hero-header"><h1 class="og-hero-title">${words.pictures}</h1></div>
        ${buildStickyActionsHTML()}
        <div class="og-subtab-pad">
          <div class="og-date-group">Recent</div>
          <div class="og-grid-3col" data-grid-album="${options.picturesAlbum || (albums[0] && albums[0].id) || 'recent'}">
            ${list.map(buildPhotoTile).join('')}
          </div>
        </div>
      `;
    } else if (tab === 'collections') {
      const featured = albums.filter((a) => !a.essential).slice(0, 4);
      els.mainScroll.innerHTML = `
        <div class="og-hero-header"><h1 class="og-hero-title">${words.collections}</h1></div>
        ${buildStickyActionsHTML()}
        <div class="og-subtab-pad">
          <div class="og-collections-grid">
            ${featured
              .map((al) => {
                const p = al.pictures[al.cover] || al.pictures[0] || { src: '' };
                return `
                  <article class="og-story-card" data-open-album="${al.id}">
                    <img src="${p.src}" data-fb="${al.id}" alt="${al.name}" />
                    <div class="og-album-scrim"></div>
                    <div class="og-album-meta">
                      <div class="og-album-title-row"><span class="og-album-title" ${al.rtl ? 'dir="rtl"' : ''}>${al.name}</span></div>
                      <span class="og-album-count">${al.displayCount} ${words.imagesUnit}</span>
                    </div>
                  </article>
                `;
              })
              .join('')}
          </div>
        </div>
      `;
    } else {
      els.mainScroll.innerHTML = `
        <div class="og-hero-header"><h1 class="og-hero-title">${words.menu}</h1></div>
        ${buildStickyActionsHTML()}
        <div class="og-subtab-pad">
          <div class="og-menu-card">
            <button class="og-menu-row" data-og="import-photos">
              <span class="og-menu-row-left">${ICONS.upload}<span>Import local photos</span></span>
              <span class="og-menu-row-meta">Add</span>
            </button>
            <button class="og-menu-row" data-og="create-album">
              <span class="og-menu-row-left">${ICONS.plus}<span>Create new album</span></span>
              <span class="og-menu-row-meta">${albums.length}</span>
            </button>
          </div>
        </div>
      `;
    }
    attachFallbacks(els.mainScroll);
  };

  const renderViewAll = () => {
    els.viewAllCount.textContent = `${albums.length} ${words.albums.toLowerCase()}`;
    els.viewAllScroll.innerHTML = `
      <div class="og-view-all-body">
        <div class="og-albums-grid">
          ${albums.map((a) => (a.essential ? buildEssentialCard(a) : buildStandardCard(a))).join('')}
        </div>
      </div>
    `;
    attachFallbacks(els.viewAllScroll);
  };

  const renderAlbumDetail = () => {
    const al = getAlbumById(state.activeAlbumId);
    if (!al) return;
    const cover = al.pictures[al.cover] || al.pictures[0] || { src: '' };
    els.detailScroll.innerHTML = `
      <div class="og-album-hero">
        <img class="og-album-hero-bg" src="${cover.full || cover.src}" data-fb="${al.id}" alt="" />
        <div class="og-album-hero-vignette"></div>
        <div class="og-album-hero-text">
          <h2 class="og-album-hero-name" ${al.rtl ? 'dir="rtl"' : ''}>${al.name}</h2>
          <span class="og-album-hero-count">${al.displayCount} ${words.imagesUnit}</span>
        </div>
      </div>
      <div class="og-grid-3col" data-grid-album="${al.id}">
        ${al.pictures.map(buildPhotoTile).join('')}
      </div>
    `;
    attachFallbacks(els.detailScroll);
    els.detailScroll.scrollTop = 0;
    els.detailTopBtn.classList.remove('og-visible');
  };

  /* ---------- Navigation Helpers ---------- */
  const openViewAll = () => {
    const from = currentScreenName();
    state.viewAllOpen = true;
    renderViewAll();
    els.viewAllScroll.scrollTop = 0;
    els.mainScreen.classList.add('og-pushed-back');
    els.viewAllScreen.classList.remove('og-hidden-right');
    emit('screen', { screen: 'view-all', album: null, from, fromAlbum: null });
  };

  const closeViewAll = () => {
    state.viewAllOpen = false;
    els.viewAllScreen.classList.add('og-hidden-right');
    els.mainScreen.classList.remove('og-pushed-back');
    emit('screen', { screen: state.activeTab, album: null, from: 'view-all', fromAlbum: null });
  };

  const openAlbum = (albumId) => {
    const al = getAlbumById(albumId);
    if (!al) return false;
    const from = currentScreenName();
    const fromAlbum = state.activeAlbumId;
    state.activeAlbumId = al.id;
    renderAlbumDetail();
    if (state.viewAllOpen) els.viewAllScreen.classList.add('og-pushed-back');
    else els.mainScreen.classList.add('og-pushed-back');
    els.detailScreen.classList.remove('og-hidden-right');
    emit('screen', { screen: 'album', album: al.id, from, fromAlbum });
    return true;
  };

  const closeAlbum = () => {
    if (!state.activeAlbumId) return;
    const fromAlbum = state.activeAlbumId;
    state.activeAlbumId = null;
    els.detailScreen.classList.add('og-hidden-right');
    if (state.viewAllOpen) els.viewAllScreen.classList.remove('og-pushed-back');
    else els.mainScreen.classList.remove('og-pushed-back');
    emit('screen', { screen: currentScreenName(), album: null, from: 'album', fromAlbum });
  };

  const openPhoto = (albumId, index) => {
    const al = getAlbumById(albumId);
    const list = al ? al.pictures : getPicturesTabList();
    if (!list.length) return;
    const idx = Math.max(0, Math.min(list.length - 1, index));
    state.lightboxOpen = true;
    state.lightboxAlbumId = albumId;
    state.lightboxPhotos = list;
    state.lightboxIndex = idx;
    state.lightboxChromeHidden = false;
    state.lightboxZoomed = false;

    els.lbTrack.innerHTML = list
      .map((p, i) => `<div class="og-lb-slide"><img src="${p.full || p.src}" data-fb="${p.title || i}" alt="${p.title || ''}" /></div>`)
      .join('');
    els.lbFilm.innerHTML = list
      .map((p, i) => `<div class="og-film-thumb ${i === idx ? 'og-active' : ''}" data-film-idx="${i}"><img src="${p.src}" data-fb="${p.title || i}" alt="" /></div>`)
      .join('');
    attachFallbacks(els.lb);
    syncLightbox(false);
    els.lb.classList.remove('og-chrome-hidden');
    els.lb.classList.add('og-open');
    els.lb.setAttribute('aria-hidden', 'false');
    emit('photo', { album: albumId, index: idx });
  };

  const syncLightbox = (animate = true) => {
    const idx = state.lightboxIndex;
    els.lbTrack.classList.toggle('og-dragging', !animate);
    els.lbTrack.style.transform = `translate3d(${-idx * 100}%, 0, 0)`;
    els.lbTrack.querySelectorAll('img').forEach((img, i) => {
      if (i !== idx) img.classList.remove('og-zoomed');
    });
    state.lightboxZoomed = false;

    const thumbs = Array.from(els.lbFilm.querySelectorAll('.og-film-thumb'));
    thumbs.forEach((t, i) => t.classList.toggle('og-active', i === idx));
    const activeThumb = thumbs[idx];
    if (activeThumb) {
      const targetLeft = activeThumb.offsetLeft - els.lbFilm.clientWidth / 2 + activeThumb.clientWidth / 2;
      els.lbFilm.scrollTo({ left: targetLeft, behavior: animate ? 'smooth' : 'auto' });
    }
    const cur = state.lightboxPhotos[idx];
    if (cur) {
      els.lbFavBtn.innerHTML = cur.favourite ? ICONS.heartFilled : ICONS.heart;
    }
  };

  const closePhoto = () => {
    if (!state.lightboxOpen) return;
    const detail = { album: state.lightboxAlbumId, index: state.lightboxIndex };
    state.lightboxOpen = false;
    els.lb.classList.remove('og-open');
    els.lb.setAttribute('aria-hidden', 'true');
    emit('photo-close', detail);
  };

  /* ---------- Vesper-compatible `inView()` Method ---------- */
  const inView = () => {
    const grid = state.activeAlbumId
      ? els.detailScroll.querySelector('.og-grid-3col')
      : state.activeTab === 'pictures'
      ? els.mainScroll.querySelector('.og-grid-3col')
      : null;
    if (!grid) return [];

    const scroller = state.activeAlbumId ? els.detailScroll : els.mainScroll;
    const sRect = scroller.getBoundingClientRect();
    const topEdge = sRect.top + 60;
    const bottomEdge = sRect.bottom - (state.activeAlbumId ? 12 : 84);
    const albumId = grid.dataset.gridAlbum || state.activeAlbumId;

    const out = [];
    grid.querySelectorAll('.og-tile').forEach((tile) => {
      const r = tile.getBoundingClientRect();
      if (r.height <= 0) return;
      const overlap = Math.min(r.bottom, bottomEdge) - Math.max(r.top, topEdge);
      if (overlap > 0) {
        out.push({
          album: albumId,
          index: Number(tile.dataset.photoIdx),
          visible: Math.min(1, Math.round((overlap / r.height) * 1000) / 1000)
        });
      }
    });
    return out;
  };

  /* ---------- Modals ---------- */
  const openModal = (html) => {
    els.modalSheet.innerHTML = html;
    els.modalBg.classList.add('og-open');
  };
  const closeModal = () => els.modalBg.classList.remove('og-open');

  /* ---------- Event Listeners ---------- */
  const onMainScroll = () => {
    const y = els.mainScroll.scrollTop;
    const hero = els.mainScroll.querySelector('.og-hero-header');
    const actions = els.mainScroll.querySelector('.og-main-actions');
    const heroH = hero ? hero.offsetHeight : 140;

    if (hero) {
      // Smoothly fade the centered "Albums" title out as it scrolls upward (no top-left replacement!)
      const p = Math.min(1, y / Math.max(60, heroH * 0.72));
      hero.style.opacity = String(1 - p);
      hero.style.transform = `translateY(${-p * 10}px)`;
    }

    if (actions) {
      // Once pinned at top-right AND album cards begin scrolling underneath, morph into frosted glass pill
      actions.classList.toggle('og-glass-on', y > heroH + 14);
    }

    els.mainTopBtn.classList.toggle('og-visible', y > 260);
  };

  const onDetailScroll = () => {
    const el = els.detailScroll;
    const y = el.scrollTop;
    const bg = el.querySelector('.og-album-hero-bg');
    if (bg && y < 320) bg.style.transform = `translateY(${y * 0.32}px) scale(1.06)`;
    els.detailTopBtn.classList.toggle('og-visible', y > 240);

    const maxS = Math.max(1, el.scrollHeight - el.clientHeight);
    const ratio = Math.min(1, Math.max(0, y / maxS));
    const railH = Math.max(0, els.fastRail.clientHeight - 44);
    els.fastThumb.style.transform = `translateY(${ratio * railH}px)`;
    els.fastRail.classList.add('og-active');
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => els.fastRail.classList.remove('og-active'), 900);
  };

  els.mainScroll.addEventListener('scroll', onMainScroll, { passive: true });
  els.detailScroll.addEventListener('scroll', onDetailScroll, { passive: true });
  els.mainTopBtn.addEventListener('click', () => els.mainScroll.scrollTo({ top: 0, behavior: 'smooth' }));
  els.detailTopBtn.addEventListener('click', () => els.detailScroll.scrollTo({ top: 0, behavior: 'smooth' }));

  els.navItems.forEach((btn) => {
    btn.addEventListener('click', () => {
      const prev = currentScreenName();
      state.activeTab = btn.dataset.tab;
      renderMainTab();
      emit('screen', { screen: state.activeTab, album: null, from: prev, fromAlbum: null });
    });
  });

  els.searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    if (state.activeTab === 'albums') renderMainTab();
  });

  els.fileInput.addEventListener('change', (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const target = getAlbumById(state.activeAlbumId) || getAlbumById('camera') || albums[0];
    if (!target) return;
    files.forEach((file) => {
      const url = URL.createObjectURL(file);
      target.pictures.unshift({ src: url, full: url, title: file.name.replace(/\.[^.]+$/, ''), favourite: false });
      target.displayCount++;
    });
    if (state.activeAlbumId) renderAlbumDetail();
    else renderMainTab();
    toast(`Added ${files.length} photo${files.length > 1 ? 's' : ''}`);
    e.target.value = '';
  });

  const onRootClick = (e) => {
    const alCard = e.target.closest('[data-open-album]');
    if (alCard) {
      openAlbum(alCard.dataset.openAlbum);
      return;
    }

    const tile = e.target.closest('.og-tile');
    if (tile) {
      const grid = tile.closest('.og-grid-3col');
      const albumId = (grid && grid.dataset.gridAlbum) || state.activeAlbumId || (albums[0] && albums[0].id);
      openPhoto(albumId, Number(tile.dataset.photoIdx || 0));
      return;
    }

    const filmThumb = e.target.closest('.og-film-thumb');
    if (filmThumb) {
      state.lightboxIndex = Number(filmThumb.dataset.filmIdx || 0);
      syncLightbox(true);
      emit('photo', { album: state.lightboxAlbumId, index: state.lightboxIndex });
      return;
    }

    if (e.target === els.modalBg) {
      closeModal();
      return;
    }

    const actEl = e.target.closest('[data-og]');
    if (!actEl) return;
    const act = actEl.dataset.og;

    switch (act) {
      case 'open-view-all':
        openViewAll();
        break;
      case 'close-view-all':
        closeViewAll();
        break;
      case 'close-album':
        closeAlbum();
        break;
      case 'open-search':
        state.searchOpen = true;
        els.searchBar.classList.add('og-open');
        els.searchInput.focus();
        break;
      case 'close-search':
        state.searchOpen = false;
        state.searchQuery = '';
        els.searchInput.value = '';
        els.searchBar.classList.remove('og-open');
        if (state.activeTab === 'albums') renderMainTab();
        break;
      case 'create-album':
        openModal(`
          <h3>Create album</h3>
          <input type="text" class="og-modal-input" id="ogNewAlbumInput" placeholder="Album name" />
          <div class="og-modal-actions">
            <button class="og-btn-ghost" data-og="import-photos">Import photos</button>
            <button class="og-btn-ghost" data-og="close-modal">Cancel</button>
            <button class="og-btn-primary" data-og="confirm-create-album">Create</button>
          </div>
        `);
        setTimeout(() => {
          const inp = root.querySelector('#ogNewAlbumInput');
          if (inp) inp.focus();
        }, 50);
        break;
      case 'confirm-create-album': {
        const inp = root.querySelector('#ogNewAlbumInput');
        const name = inp ? inp.value.trim() : '';
        if (!name) return;
        const sample = (albums[0] && albums[0].pictures[0]) || SAMPLE_PHOTOS[0];
        const created = normalizeAlbum({
          id: `album-${Date.now()}`,
          name,
          displayCount: 1,
          hasNewDot: true,
          pictures: [{ ...sample }]
        }, albums.length);
        albums.push(created);
        closeModal();
        renderMainTab();
        emit('album-create', { album: created });
        toast(`Created "${name}"`);
        break;
      }
      case 'import-photos':
        closeModal();
        els.fileInput.click();
        break;
      case 'open-menu':
        openModal(`
          <h3>Gallery options</h3>
          <div class="og-menu-card" style="margin:0 0 14px;">
            <button class="og-menu-row" data-og="import-photos"><span>Import local photos</span></button>
            <button class="og-menu-row" data-og="create-album"><span>Create new album</span></button>
          </div>
          <div class="og-modal-actions"><button class="og-btn-ghost" data-og="close-modal">Close</button></div>
        `);
        break;
      case 'cloud-sync':
        toast('Cloud sync paused');
        break;
      case 'album-more':
        toast('Sort / Rename / Manage album');
        break;
      case 'close-modal':
        closeModal();
        break;
      case 'close-lb':
        closePhoto();
        break;
      case 'lb-fav': {
        const cur = state.lightboxPhotos[state.lightboxIndex];
        if (cur) {
          cur.favourite = !cur.favourite;
          syncLightbox(false);
          if (state.activeAlbumId) renderAlbumDetail();
          emit('favourite', { album: state.lightboxAlbumId, index: state.lightboxIndex, favourite: cur.favourite });
          toast(cur.favourite ? 'Added to Favourites' : 'Removed from Favourites');
        }
        break;
      }
      case 'lb-zoom': {
        const img = els.lbTrack.querySelectorAll('.og-lb-slide img')[state.lightboxIndex];
        if (img) {
          state.lightboxZoomed = !state.lightboxZoomed;
          img.classList.toggle('og-zoomed', state.lightboxZoomed);
        }
        break;
      }
      case 'lb-info': {
        const cur = state.lightboxPhotos[state.lightboxIndex];
        if (cur) {
          openModal(`
            <h3>Details</h3>
            <p style="margin:0 0 14px;color:var(--og-text-secondary);font-size:14px;">${cur.title || 'Image'} • One UI 9 Gallery</p>
            <div class="og-modal-actions"><button class="og-btn-primary" data-og="close-modal">Done</button></div>
          `);
        }
        break;
      }
      /* CUSTOMIZE: Action Hooks — wire your host app's own editor, AI, share, or sync logic here */
      case 'lb-edit':
        toast('Editor hook ready');
        break;
      case 'lb-ai':
        toast('Galaxy AI Edit hook ready');
        break;
      case 'lb-share':
        toast('Share hook ready');
        break;
      case 'lb-delete': {
        const removed = state.lightboxPhotos.splice(state.lightboxIndex, 1)[0];
        if (!removed) return;
        const al = getAlbumById(state.lightboxAlbumId);
        if (al && al.displayCount > 0) al.displayCount--;
        if (!state.lightboxPhotos.length) closePhoto();
        else openPhoto(state.lightboxAlbumId, Math.min(state.lightboxIndex, state.lightboxPhotos.length - 1));
        if (state.activeAlbumId) renderAlbumDetail();
        toast('Moved to Recycle bin');
        break;
      }
      case 'lb-more':
        toast('More options');
        break;
    }
  };
  root.addEventListener('click', onRootClick);

  /* Lightbox Drag / Swipe / Double-Tap */
  let startX = 0;
  let deltaX = 0;
  let dragging = false;
  let lastTap = 0;

  const onPtrDown = (e) => {
    if (!state.lightboxOpen) return;
    dragging = true;
    startX = e.clientX;
    deltaX = 0;
    els.lbTrack.classList.add('og-dragging');
  };
  const onPtrMove = (e) => {
    if (!dragging) return;
    deltaX = e.clientX - startX;
    const base = -state.lightboxIndex * 100;
    const w = Math.max(1, els.lbStage.clientWidth);
    els.lbTrack.style.transform = `translate3d(${base + (deltaX / w) * 100}%, 0, 0)`;
  };
  const onPtrUp = () => {
    if (!dragging) return;
    dragging = false;
    if (Math.abs(deltaX) > 55) {
      let changed = false;
      if (deltaX < 0 && state.lightboxIndex < state.lightboxPhotos.length - 1) {
        state.lightboxIndex++;
        changed = true;
      } else if (deltaX > 0 && state.lightboxIndex > 0) {
        state.lightboxIndex--;
        changed = true;
      }
      syncLightbox(true);
      if (changed) emit('photo', { album: state.lightboxAlbumId, index: state.lightboxIndex });
    } else if (Math.abs(deltaX) < 8) {
      const now = Date.now();
      if (now - lastTap < 280) {
        const img = els.lbTrack.querySelectorAll('.og-lb-slide img')[state.lightboxIndex];
        if (img) {
          state.lightboxZoomed = !state.lightboxZoomed;
          img.classList.toggle('og-zoomed', state.lightboxZoomed);
        }
      } else {
        state.lightboxChromeHidden = !state.lightboxChromeHidden;
        els.lb.classList.toggle('og-chrome-hidden', state.lightboxChromeHidden);
      }
      lastTap = now;
      syncLightbox(true);
    } else {
      syncLightbox(true);
    }
  };

  els.lbStage.addEventListener('pointerdown', onPtrDown);
  window.addEventListener('pointermove', onPtrMove);
  window.addEventListener('pointerup', onPtrUp);

  // Initial render
  renderMainTab();

  /* ---------- Public Controller API ---------- */
  return {
    root,
    current: currentScreenName,
    inView,
    openAlbum,
    closeAlbum,
    openViewAll,
    closeViewAll,
    openPhoto: (idx) => openPhoto(state.activeAlbumId || (albums[0] && albums[0].id), idx),
    closePhoto,
    setTab(tab) {
      state.activeTab = tab;
      closePhoto();
      closeAlbum();
      closeViewAll();
      renderMainTab();
    },
    setPictures(albumId, pictures) {
      const al = getAlbumById(albumId);
      if (!al) return false;
      al.pictures = pictures.map((p, i) => normalizePicture(p, i));
      if (state.activeAlbumId === albumId) renderAlbumDetail();
      else renderMainTab();
      return true;
    },
    setAlbum(albumId, patch) {
      const al = getAlbumById(albumId);
      if (!al) return false;
      Object.assign(al, patch);
      if (Array.isArray(patch.pictures)) {
        al.pictures = patch.pictures.map((p, i) => normalizePicture(p, i));
      }
      if (state.activeAlbumId === albumId) renderAlbumDetail();
      if (state.viewAllOpen) renderViewAll();
      renderMainTab();
      return true;
    },
    setAlbums(nextAlbums) {
      albums = nextAlbums.map(normalizeAlbum);
      if (state.activeAlbumId && !getAlbumById(state.activeAlbumId)) closeAlbum();
      else if (state.activeAlbumId) renderAlbumDetail();
      if (state.viewAllOpen) renderViewAll();
      renderMainTab();
    },
    setWords(nextWords) {
      words = { ...words, ...nextWords };
      if (state.activeAlbumId) renderAlbumDetail();
      if (state.viewAllOpen) renderViewAll();
      renderMainTab();
    },
    setTheme(theme) {
      state.theme = resolveTheme(theme);
      root.dataset.theme = state.theme;
      syncStatusBar();
    },
    getState() {
      return {
        words: { ...words },
        theme: state.theme,
        openOn: state.activeTab,
        albums: albums.map((a) => ({ ...a, pictures: a.pictures.map((p) => ({ ...p })) }))
      };
    },
    exit() {
      window.removeEventListener('pointermove', onPtrMove);
      window.removeEventListener('pointerup', onPtrUp);
      clearTimeout(scrollTimer);
      clearTimeout(toastTimer);
      root.remove();
      if (isBody) {
        if (prevSbar) document.documentElement.style.setProperty('--sbar', prevSbar);
        else document.documentElement.style.removeProperty('--sbar');
        if (themeMeta && prevThemeColor != null) themeMeta.setAttribute('content', prevThemeColor);
      }
      if (typeof options.onExit === 'function') options.onExit();
    }
  };
}
