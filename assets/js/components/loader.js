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
  'announcement-banner': '<div class="announcement-banner" role="status" aria-live="polite"><div class="container d-flex align-items-center justify-content-center position-relative"><span class="announcement-banner__text">5 Years in Business | IIT JEE · NEET · KCET · Olympiad · Board Exams | CBSE · ICSE · IGCSE · State Board | Free Demo Classes Available | Call: 8660635160</span><button type="button" class="announcement-banner__dismiss" aria-label="Dismiss announcement banner">×</button></div></div>',
  navbar: '<nav class="navbar navbar-expand-lg navbar-transparent sticky-top" role="navigation" aria-label="Main navigation"><div class="container"><a class="navbar-brand d-flex align-items-center gap-2" href="{{basePath}}index.html"><img src="{{basePath}}assets/img/logo.jpeg" alt="KAM CLASSES logo" class="navbar-brand__logo" loading="eager"><span class="navbar-brand__text">KAM CLASSES</span></a><button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar" aria-controls="#mainNavbar" aria-expanded="false" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button><div class="collapse navbar-collapse" id="mainNavbar"><ul class="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-3"><li class="nav-item"><a class="nav-link" href="{{basePath}}index.html">Home</a></li><li class="nav-item"><a class="nav-link" href="{{basePath}}pages/about.html">About</a></li><li class="nav-item"><a class="nav-link" href="{{basePath}}pages/courses.html">Courses</a></li><li class="nav-item"><a class="nav-link" href="{{basePath}}pages/results.html">Results</a></li><li class="nav-item"><a class="nav-link" href="{{basePath}}pages/gallery.html">Gallery</a></li><li class="nav-item"><a class="nav-link" href="{{basePath}}pages/contact.html">Contact</a></li></ul><a class="btn btn-warning rounded-pill navbar-call-btn" href="tel:8660635160" aria-label="Call KAM CLASSES now">Call Now</a></div></div></nav>',
  footer: '<footer class="site-footer"><div class="container py-5"><div class="row g-4"><div class="col-lg-4"><img src="{{basePath}}assets/img/logo.jpeg" alt="KAM CLASSES logo" class="site-footer__logo mb-3" loading="lazy"><h3 class="site-footer__brand">KAM CLASSES</h3><p class="site-footer__tagline">5 Years of focused coaching for strong results</p><div class="site-footer__socials d-flex gap-3"><a href="#" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="bi bi-instagram"></i></a><a href="#" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><i class="bi bi-youtube"></i></a><a href="#" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i class="bi bi-facebook"></i></a></div></div><div class="col-lg-4"><h4>Quick Links</h4><ul class="list-unstyled site-footer__links"><li><a href="{{basePath}}index.html">Home</a></li><li><a href="{{basePath}}pages/about.html">About</a></li><li><a href="{{basePath}}pages/courses.html">Courses</a></li><li><a href="{{basePath}}pages/results.html">Results</a></li><li><a href="{{basePath}}pages/gallery.html">Gallery</a></li><li><a href="{{basePath}}pages/contact.html">Contact</a></li></ul></div><div class="col-lg-4"><h4>Contact Info</h4><p class="mb-2">582, Annapurneshwari Tower, Immadihalli Main Rd, Whitefield, Bengaluru, Karnataka - 560066</p><p class="mb-2"><a href="tel:8660635160">8660635160</a></p><a class="btn btn-success btn-sm mb-3" href="https://wa.me/918660635160?text=Hello%2C%20I%20want%20to%20know%20about%20admissions%20at%20KAM%20CLASSES" target="_blank" rel="noopener noreferrer">WhatsApp</a><p class="mb-0">Tuesday to Sunday: 9:00 AM to 8:00 PM<br>Monday: Closed</p></div></div><div class="site-footer__bottom pt-4 mt-4">© 2026 KAM CLASSES. All Rights Reserved. | Whitefield, Bengaluru</div></div></footer>',
  'cta-strip': '<section class="cta-strip"><div class="container py-5 text-center text-white"><h2 class="mb-2">Ready to Begin Your Journey?</h2><p class="mb-4">Book a free counseling session or free demo class today. No commitment required.</p><a href="{{basePath}}pages/contact.html" class="btn btn-warning rounded-pill px-4" aria-label="Contact KAM CLASSES now">Contact Us Now</a></div></section>',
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

window.kamComponentsReady = document.readyState === 'loading'
  ? new Promise((resolve) => {
      document.addEventListener('DOMContentLoaded', async () => {
        await bootstrapComponents();
        resolve();
      });
    })
  : bootstrapComponents();

const componentsReady = window.kamComponentsReady;

export { componentsReady };
