// assets/js/components/carousel.js
import { renderTestimonials } from '../data-loader.js';

/** Initializes the Bootstrap carousel after testimonial slides are rendered. */
export async function initTestimonialsCarousel() {
  const carouselElement = document.getElementById('testimonials-carousel');
  if (!carouselElement) return;

  await renderTestimonials('testimonials-carousel');
  if (!window.bootstrap?.Carousel) return;

  const instance = bootstrap.Carousel.getOrCreateInstance(carouselElement, {
    interval: 4200,
    pause: false,
    ride: 'carousel'
  });

  let lockedByUserClick = false;

  const pauseCarousel = () => {
    instance.pause();
  };

  const resumeCarousel = () => {
    if (!lockedByUserClick) {
      instance.cycle();
    }
  };

  const lockAndPauseCarousel = () => {
    lockedByUserClick = true;
    instance.pause();
  };

  carouselElement.addEventListener('mouseenter', pauseCarousel);
  carouselElement.addEventListener('mouseleave', resumeCarousel);
  carouselElement.addEventListener('focusin', pauseCarousel);
  carouselElement.addEventListener('focusout', resumeCarousel);
  carouselElement.addEventListener('click', lockAndPauseCarousel);
  carouselElement.addEventListener('touchstart', pauseCarousel, { passive: true });
  carouselElement.addEventListener('touchend', resumeCarousel, { passive: true });

  instance.cycle();
}
