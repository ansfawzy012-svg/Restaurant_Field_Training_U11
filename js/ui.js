// UI interactions: mobile navigation, menu filtering, and gallery lightbox
import { qs, qsa } from './utils.js';

export function setupMobileMenu() {
  const toggle = qs('#nav-toggle');
  const links = qs('#nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.innerHTML = isOpen
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  });

  qsa('a', links).forEach(link => link.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  }));
}

export function setupMenuFilters() {
  const filterBar = qs('#menu-filters');
  const items = qsa('.menu-item');
  if (!filterBar) return;

  filterBar.addEventListener('click', event => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    qsa('.filter-btn', filterBar).forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const selected = button.dataset.filter;
    items.forEach(item => {
      item.hidden = selected !== 'all' && item.dataset.category !== selected;
    });
  });
}

export function setupGalleryLightbox() {
  const gallery = qs('#gallery-grid');
  const lightbox = qs('#lightbox');
  const preview = qs('#lightbox-image');
  const close = qs('#lightbox-close');
  if (!gallery || !lightbox || !preview || !close) return;

  const closeBox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    preview.src = '';
  };

  gallery.addEventListener('click', event => {
    const tile = event.target.closest('.gallery-tile');
    if (!tile) return;
    preview.src = tile.dataset.full;
    preview.alt = tile.querySelector('img')?.alt || 'Gallery preview';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  });

  close.addEventListener('click', closeBox);
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) closeBox();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeBox();
  });
}
