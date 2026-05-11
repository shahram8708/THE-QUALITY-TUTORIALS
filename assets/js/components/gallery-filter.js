// assets/js/components/gallery-filter.js
let currentVisibleItems = [];
let currentIndex = 0;

/** Loads gallery images into view when they enter the viewport. */
function initGalleryLazyLoad() {
  const lazyImages = Array.from(document.querySelectorAll('.gallery-item img[data-src]'));
  if (!lazyImages.length) return;

  const observer = new IntersectionObserver((entries, instance) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const image = entry.target;
      image.src = image.dataset.src;
      image.removeAttribute('data-src');
      image.closest('.gallery-item')?.classList.add('is-visible');
      instance.unobserve(image);
    });
  }, { threshold: 0.25 });

  lazyImages.forEach((image) => observer.observe(image));
}

/** Updates the gallery lightbox with the current item. */
function updateLightbox(items, index) {
  const lightboxImage = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  if (!lightboxImage || !lightboxCaption || !items.length) return;

  const item = items[index];
  const image = item.querySelector('img');
  lightboxImage.src = image.dataset.src || image.src;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent = item.querySelector('.gallery-item__caption')?.textContent || '';
  currentIndex = index;
}

/** Opens the gallery lightbox for a clicked item. */
function openLightbox(index) {
  const modalElement = document.getElementById('galleryLightbox');
  const modal = window.bootstrap?.Modal?.getOrCreateInstance(modalElement);
  if (!modal) return;

  const visibleItems = Array.from(document.querySelectorAll('.gallery-item')).filter((item) => item.style.display !== 'none');
  if (!visibleItems.length) return;
  currentVisibleItems = visibleItems;
  const safeIndex = ((index % visibleItems.length) + visibleItems.length) % visibleItems.length;
  updateLightbox(visibleItems, safeIndex);
  modal.show();
}

/** Navigates to the previous gallery item in the lightbox. */
function showPrevious() {
  if (!currentVisibleItems.length) return;
  const nextIndex = (currentIndex - 1 + currentVisibleItems.length) % currentVisibleItems.length;
  updateLightbox(currentVisibleItems, nextIndex);
}

/** Navigates to the next gallery item in the lightbox. */
function showNext() {
  if (!currentVisibleItems.length) return;
  const nextIndex = (currentIndex + 1) % currentVisibleItems.length;
  updateLightbox(currentVisibleItems, nextIndex);
}

/** Initializes gallery filters, lightbox controls, and keyboard handling. */
export function initGalleryFilter() {
  const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  if (!filterButtons.length || !galleryItems.length) return;

  initGalleryLazyLoad();

  const applyFilter = (filterValue) => {
    galleryItems.forEach((item) => {
      const isVisible = filterValue === 'all' || item.dataset.category === filterValue;
      item.style.display = isVisible ? '' : 'none';
      if (isVisible) item.classList.add('is-visible');
    });
    currentVisibleItems = galleryItems.filter((item) => item.style.display !== 'none');
  };

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filterButtons.forEach((currentButton) => currentButton.classList.remove('active'));
      button.classList.add('active');
      applyFilter(button.dataset.filter || 'all');
    });
  });

  document.getElementById('gallery-grid')?.addEventListener('click', (event) => {
    const item = event.target.closest('.gallery-item');
    if (!item) return;
    const visibleItems = Array.from(document.querySelectorAll('.gallery-item')).filter((entry) => entry.style.display !== 'none');
    openLightbox(visibleItems.indexOf(item));
  });

  document.getElementById('gallery-grid')?.addEventListener('keydown', (event) => {
    const item = event.target.closest('.gallery-item');
    if (!item) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      const visibleItems = Array.from(document.querySelectorAll('.gallery-item')).filter((entry) => entry.style.display !== 'none');
      openLightbox(visibleItems.indexOf(item));
    }
  });

  document.getElementById('lightbox-prev')?.addEventListener('click', showPrevious);
  document.getElementById('lightbox-next')?.addEventListener('click', showNext);

  document.addEventListener('keydown', (event) => {
    const modalElement = document.getElementById('galleryLightbox');
    const isOpen = modalElement?.classList.contains('show');
    if (!isOpen) return;
    if (event.key === 'ArrowLeft') showPrevious();
    if (event.key === 'ArrowRight') showNext();
    if (event.key === 'Escape') bootstrap.Modal.getOrCreateInstance(modalElement).hide();
  });

  applyFilter('all');
}
