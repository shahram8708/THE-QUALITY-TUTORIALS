// assets/js/components/loader.js
import { BASE_PATH } from '../path-config.js';
import { initActiveNavLink, initAnnouncementBanner, initNavbarScroll } from './navbar.js';

const componentMap = {
  'announcement-banner': 'components/announcement-banner.html',
  navbar: 'components/navbar.html',
  footer: 'components/footer.html',
  'cta-strip': 'components/cta-strip.html',
  'page-hero-banner': 'components/page-hero-banner.html'
};

const templateFallbacks = {
  'announcement-banner': '<div class="announcement-banner" role="status" aria-live="polite"><div class="container d-flex align-items-center justify-content-center position-relative"><span class="announcement-banner__text">The Quality Tutorials, Mumbai</span><button type="button" class="announcement-banner__dismiss" aria-label="Dismiss announcement banner">×</button></div></div>',
  navbar: '<nav class="navbar navbar-expand-lg navbar-transparent sticky-top" role="navigation" aria-label="Main navigation"><div class="container"><a class="navbar-brand d-flex align-items-center gap-2" href="{{basePath}}index.html"><img src="{{basePath}}assets/img/logo.jpeg" alt="The Quality Tutorials logo" class="navbar-brand__logo" loading="eager"><span class="navbar-brand__text">The Quality Tutorials</span></a></div></nav>',
  footer: '<footer class="site-footer"><div class="container py-5"><div class="site-footer__bottom">The Quality Tutorials</div></div></footer>',
  'cta-strip': '<section class="cta-strip"><div class="container py-5 text-center text-white"><h2 class="mb-2">Contact The Quality Tutorials</h2><a href="{{basePath}}pages/contact.html" class="btn btn-warning rounded-pill px-4">Contact</a></div></section>',
  'page-hero-banner': '<section class="page-hero-banner"><div class="container text-center text-white py-5"><h1 class="page-hero-banner__title">{{title}}</h1><p class="page-hero-banner__breadcrumb mb-0">{{breadcrumb}}</p></div></section>'
};

/** Loads a template with network fetch first and a local fallback second. */
async function loadTemplate(filePath, componentName) {
  try {
    const response = await fetch(new URL(`../../../${filePath}`, import.meta.url));
    if (!response.ok) throw new Error(`Unable to load ${filePath}`);
    return response.text();
  } catch {
    return templateFallbacks[componentName] || '';
  }
}

/** Loads a component fragment into the target selector with token replacement. */
export async function loadComponent(selector, filePath) {
  const container = document.querySelector(selector);
  if (!container) return;

  const componentName = Object.keys(componentMap).find((name) => componentMap[name] === filePath) || '';
  const template = await loadTemplate(filePath, componentName);
  const tokens = {
    basePath: BASE_PATH,
    title: container.dataset.title || '',
    breadcrumb: container.dataset.breadcrumb || ''
  };
  container.innerHTML = template.replace(/{{(\w+)}}/g, (_, token) => tokens[token] ?? '');
}

/** Loads all registered components on the page. */
export async function loadRegisteredComponents() {
  const placeholders = Array.from(document.querySelectorAll('[data-component]'));
  await Promise.all(placeholders.map(async (placeholder) => {
    const componentName = placeholder.dataset.component;
    const filePath = componentMap[componentName];
    if (!filePath) return;
    const template = await loadTemplate(filePath, componentName);
    const tokens = {
      basePath: BASE_PATH,
      title: placeholder.dataset.title || '',
      breadcrumb: placeholder.dataset.breadcrumb || ''
    };
    placeholder.innerHTML = template.replace(/{{(\w+)}}/g, (_, token) => tokens[token] ?? '');
  }));
}

const bootstrapComponents = async () => {
  await loadRegisteredComponents();
  initAnnouncementBanner();
  initNavbarScroll();
  initActiveNavLink();
};

window.siteComponentsReady = document.readyState === 'loading'
  ? new Promise((resolve) => {
      document.addEventListener('DOMContentLoaded', async () => {
        await bootstrapComponents();
        resolve();
      });
    })
  : bootstrapComponents();

const componentsReady = window.siteComponentsReady;

export { componentsReady };
