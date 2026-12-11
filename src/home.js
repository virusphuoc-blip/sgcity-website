import './styles/main.css';
import downloadConfig from './download-links.json';
import { resolvePlatformLink } from './download-config.js';

function applyDownloadConfig(config) {
  const versionText = `Phiên bản ${config.version}`;
  document.querySelectorAll('[data-version-label]').forEach((el) => {
    el.textContent = versionText;
  });

  ['windows', 'android'].forEach((key) => {
    const linkEl = document.getElementById(`dl-${key}`);
    if (!linkEl) return;

    const info = resolvePlatformLink(config.platforms?.[key]);
    linkEl.setAttribute('href', info.href);

    if (info.external) {
      linkEl.setAttribute('target', '_blank');
      linkEl.setAttribute('rel', 'noopener noreferrer');
    } else {
      linkEl.removeAttribute('target');
      linkEl.removeAttribute('rel');
    }
  });

  const iosBtn = document.getElementById('dl-ios');
  if (iosBtn) {
    iosBtn.textContent = config.platforms?.ios?.statusText || 'Sắp ra mắt';
    iosBtn.setAttribute('disabled', '');
    iosBtn.setAttribute('aria-disabled', 'true');
  }
}

applyDownloadConfig(downloadConfig);
