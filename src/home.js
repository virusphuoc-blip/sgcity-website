import './styles/themes.css';
import './styles/main.css';
import {
  DEFAULT_SITE_CONFIG,
  THEMES,
  applyTheme,
  getSavedUserTheme,
  loadSiteConfig,
  saveUserTheme,
  validateDownloadUrl,
} from './site-config.js';
import { GALLERY_SCENES, getHeroSkylineSvg } from './artworks.js';

const THEME_MAP = new Map(THEMES.map((t) => [t.id, t]));

function setActiveThemeUI(themeId) {
  const active = applyTheme(themeId);
  document.querySelectorAll('[data-theme-pick]').forEach((btn) => {
    const isSelected = btn.getAttribute('data-theme-pick') === active;
    btn.setAttribute('aria-pressed', String(isSelected));
  });
  const hudThemeEl = document.getElementById('hud-theme-name');
  if (hudThemeEl) {
    hudThemeEl.textContent = (THEME_MAP.get(active)?.name || 'Neon Sài Gòn').toUpperCase();
  }
}

function initThemeSwitcher() {
  const saved = getSavedUserTheme();
  setActiveThemeUI(saved || DEFAULT_SITE_CONFIG.defaultTheme);

  document.querySelectorAll('[data-theme-pick]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextTheme = btn.getAttribute('data-theme-pick');
      saveUserTheme(nextTheme);
      setActiveThemeUI(nextTheme);
    });
  });
}

function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (!btn || !drawer) return;

  const toggle = (forceOpen) => {
    const open = typeof forceOpen === 'boolean' ? forceOpen : drawer.hidden;
    drawer.hidden = !open;
    drawer.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
  };

  btn.addEventListener('click', () => toggle());
  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => toggle(false));
  });
}

function renderArtworks() {
  const skylineLayer = document.getElementById('hero-skyline-layer');
  if (skylineLayer) {
    skylineLayer.innerHTML = getHeroSkylineSvg();
  }

  const previewFrame = document.getElementById('hero-preview-frame');
  if (previewFrame && GALLERY_SCENES[0]) {
    previewFrame.innerHTML = GALLERY_SCENES[0].svg;
  }

  const galleryGrid = document.getElementById('gallery-grid');
  if (!galleryGrid) return;

  galleryGrid.innerHTML = '';
  GALLERY_SCENES.forEach((scene) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'gallery-card';
    card.innerHTML = `
      <div class="gallery-thumb">${scene.svg}</div>
      <div class="gallery-caption">
        <h3>${escapeHtml(scene.title)}</h3>
        <p>${escapeHtml(scene.desc)}</p>
      </div>
    `;
    card.addEventListener('click', () => openLightbox(scene));
    galleryGrid.appendChild(card);
  });
}

function openLightbox(scene) {
  const modal = document.getElementById('lightbox');
  const title = document.getElementById('lightbox-title');
  const body = document.getElementById('lightbox-body');
  const desc = document.getElementById('lightbox-desc');
  if (!modal || !title || !body || !desc) return;

  title.textContent = scene.title;
  body.innerHTML = scene.svg;
  desc.textContent = scene.desc;
  modal.hidden = false;
}

function initLightbox() {
  const modal = document.getElementById('lightbox');
  const closeBtn = document.getElementById('lightbox-close');
  if (!modal || !closeBtn) return;

  const close = () => {
    modal.hidden = true;
  };

  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) close();
  });
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function applyPlatformButton(platformKey, url, size, labels) {
  const checked = validateDownloadUrl(url, { allowEmpty: true });
  const hasValidUrl = checked.ok && Boolean(checked.value);

  const heroBtn = document.getElementById(`hero-btn-${platformKey}`);
  const heroLabel = document.querySelector(`[data-hero-label="${platformKey}"]`);
  const dlBtn = document.getElementById(`dl-btn-${platformKey}`);
  const statusBadge = document.querySelector(`[data-status="${platformKey}"]`);
  const sizeEl = document.querySelector(`[data-size="${platformKey}"]`);

  if (sizeEl) {
    sizeEl.textContent = size || (platformKey === 'ios' ? 'Đang phát triển' : 'Đang cập nhật');
  }

  if (statusBadge) {
    statusBadge.textContent = hasValidUrl ? 'Sẵn sàng' : 'Sắp ra mắt';
    statusBadge.classList.toggle('platform-status--ready', hasValidUrl);
    statusBadge.classList.toggle('platform-status--soon', !hasValidUrl);
  }

  if (heroBtn && heroLabel) {
    if (hasValidUrl) {
      heroBtn.href = checked.value;
      heroBtn.target = '_blank';
      heroBtn.rel = 'noopener noreferrer';
      heroBtn.removeAttribute('aria-disabled');
      heroBtn.classList.remove('btn-disabled');
      heroLabel.textContent = labels.heroReady;
    } else {
      heroBtn.removeAttribute('href');
      heroBtn.removeAttribute('target');
      heroBtn.setAttribute('aria-disabled', 'true');
      heroBtn.classList.add('btn-disabled');
      heroLabel.textContent = labels.heroSoon;
    }
  }

  if (dlBtn) {
    if (hasValidUrl) {
      dlBtn.href = checked.value;
      dlBtn.target = '_blank';
      dlBtn.rel = 'noopener noreferrer';
      dlBtn.removeAttribute('aria-disabled');
      dlBtn.classList.remove('btn-disabled');
      dlBtn.textContent = labels.cardReady;
    } else {
      dlBtn.removeAttribute('href');
      dlBtn.removeAttribute('target');
      dlBtn.setAttribute('aria-disabled', 'true');
      dlBtn.classList.add('btn-disabled');
      dlBtn.textContent = 'Sắp ra mắt';
    }
  }
}

function renderChangelog(entries) {
  const container = document.getElementById('changelog-list');
  if (!container) return;

  const list = Array.isArray(entries) && entries.length ? entries : DEFAULT_SITE_CONFIG.changelog;
  container.innerHTML = list
    .map((item) => {
      const points = (item.highlights || [])
        .map((line) => `<li>${escapeHtml(line)}</li>`)
        .join('');
      return `
        <article class="changelog-item">
          <div class="changelog-head">
            <span class="changelog-version">Phiên bản ${escapeHtml(item.version)}</span>
            ${item.date ? `<span class="changelog-date">${escapeHtml(item.date)}</span>` : ''}
          </div>
          <ul class="changelog-points">${points}</ul>
        </article>
      `;
    })
    .join('');
}

function applySiteConfigToPage(config) {
  const versionText = config.version || DEFAULT_SITE_CONFIG.version;

  document.querySelectorAll('[data-version-label]').forEach((el) => {
    el.textContent = `Phiên bản ${versionText}`;
  });
  document.querySelectorAll('[data-version-short]').forEach((el) => {
    el.textContent = versionText;
  });

  // Banner
  const banner = document.getElementById('site-banner');
  const bannerText = document.getElementById('site-banner-text');
  if (banner && bannerText) {
    const msg = (config.bannerText || '').trim();
    if (msg) {
      bannerText.textContent = msg;
      banner.hidden = false;
    } else {
      banner.hidden = true;
    }
  }

  // Apply default theme only if user hasn't explicitly chosen one
  if (!getSavedUserTheme()) {
    setActiveThemeUI(config.defaultTheme);
  }

  // Apply 3 platform download buttons (Windows, Android, iOS)
  applyPlatformButton('windows', config.windowsUrl, config.windowsSize, {
    heroReady: 'Tải Windows (.exe)',
    heroSoon: 'Windows (.exe) — Sắp ra mắt',
    cardReady: 'Tải cho Windows (.exe)',
  });
  applyPlatformButton('android', config.androidUrl, config.androidSize, {
    heroReady: 'Tải Android (.apk)',
    heroSoon: 'Android (.apk) — Sắp ra mắt',
    cardReady: 'Tải cho Android (.apk)',
  });
  applyPlatformButton('ios', config.iosUrl, config.iosSize, {
    heroReady: 'Tải iOS (App Store)',
    heroSoon: 'iOS — Sắp ra mắt',
    cardReady: 'Tải cho iOS (App Store / TestFlight)',
  });

  renderChangelog(config.changelog);
}

async function bootstrap() {
  initThemeSwitcher();
  initMobileMenu();
  renderArtworks();
  initLightbox();

  // Render defaults immediately so there is zero blank flash
  applySiteConfigToPage(DEFAULT_SITE_CONFIG);

  // Then fetch latest config from Firestore (if Firebase is configured)
  const { config } = await loadSiteConfig();
  applySiteConfigToPage(config);
}

bootstrap();
