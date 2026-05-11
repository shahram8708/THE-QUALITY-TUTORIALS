// assets/js/components/navbar.js
/** Applies the sticky navbar scrolled state based on window scroll position. */
export function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const updateNavbarState = () => {
    const isScrolled = window.scrollY > 60;
    navbar.classList.toggle('scrolled', isScrolled);
    navbar.classList.toggle('navbar-transparent', !isScrolled);
  };

  updateNavbarState();
  window.addEventListener('scroll', updateNavbarState, { passive: true });
}

/** Marks the active navigation link based on the current pathname. */
export function initActiveNavLink() {
  const navLinks = Array.from(document.querySelectorAll('.navbar .nav-link'));
  if (!navLinks.length) return;

  const currentPath = window.location.pathname.replace(/\\/g, '/');
  navLinks.forEach((link) => {
    const hrefPath = new URL(link.getAttribute('href'), window.location.href).pathname.replace(/\\/g, '/');
    const isHome = currentPath.endsWith('/index.html') || currentPath.endsWith('/');
    const isActive = hrefPath === currentPath || (isHome && hrefPath.endsWith('/index.html'));
    link.classList.toggle('active', isActive);
    if (isActive) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

/** Handles announcement banner dismiss persistence in sessionStorage. */
export function initAnnouncementBanner() {
  const banner = document.querySelector('.announcement-banner');
  const dismissButton = document.querySelector('.announcement-banner__dismiss');
  if (!banner || !dismissButton) return;

  if (sessionStorage.getItem('bannerDismissed') === 'true') {
    banner.hidden = true;
    return;
  }

  dismissButton.addEventListener('click', () => {
    sessionStorage.setItem('bannerDismissed', 'true');
    banner.hidden = true;
  });
}
