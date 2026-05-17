// assets/js/main.js
import { loadRegisteredComponents } from './components/loader.js';
import { renderCourseCards, renderFAQs, renderGallery, loadStats } from './data-loader.js';
import { initCounters } from './components/counter.js';
import { initTestimonialsCarousel } from './components/carousel.js';
import { initGalleryFilter } from './components/gallery-filter.js';
import { initFaqAccordion } from './components/faq.js';
import { initFormValidation } from './components/form-validate.js';

/** Boots the current page after shared components finish loading. */
async function bootstrapPage() {
  if (window.siteComponentsReady) {
    await window.siteComponentsReady;
  } else {
    await loadRegisteredComponents();
  }

  const page = document.body.dataset.page || '';

  if (page === 'home') {
    await Promise.all([
      renderCourseCards('course-cards'),
      renderFAQs('faq-home', 'general'),
      loadStats()
    ]);
    await initTestimonialsCarousel();
    initCounters();
  }

  if (page === 'courses') {
    await renderFAQs('faq-courses', 'courses');
  }

  if (page === 'gallery') {
    await renderGallery('gallery-grid');
    initGalleryFilter();
  }

  if (page === 'contact') {
    initFormValidation();
  }

  initFaqAccordion();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrapPage);
} else {
  bootstrapPage();
}
