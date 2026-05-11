// assets/js/components/carousel.js
import { renderTestimonials } from '../data-loader.js';

/** Initializes the Bootstrap carousel after testimonial slides are rendered. */
export async function initTestimonialsCarousel() {
  const carouselElement = document.getElementById('testimonials-carousel');
  if (!carouselElement) return;

  await renderTestimonials('testimonials-carousel');
  if (!window.bootstrap?.Carousel) return;

  const instance = bootstrap.Carousel.getOrCreateInstance(carouselElement, {
    interval: 4000,
    pause: 'hover',
    ride: 'carousel'
  });
  instance.cycle();
}
