// assets/js/components/counter.js
/** Animates a counter from 0 to target value over duration ms. */
export function animateCounter(element, target, duration = 1600) {
  const startTime = performance.now();
  const startValue = 0;
  const suffix = element.dataset.suffix || '';
  const timer = setInterval(() => {
    const elapsed = performance.now() - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(startValue + (target - startValue) * eased);
    element.textContent = `${value}${suffix}`;
    if (progress >= 1) clearInterval(timer);
  }, 16);
}

/** Initializes counter animation when the stats section enters view. */
export function initCounters() {
  const section = document.querySelector('#stats-counter-section');
  const counters = Array.from(document.querySelectorAll('[data-counter]'));
  if (!section || !counters.length) return;

  const observer = new IntersectionObserver((entries, instance) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      counters.forEach((counter) => animateCounter(counter, Number(counter.dataset.counter), 1600));
      instance.unobserve(section);
    });
  }, { threshold: 0.5 });

  observer.observe(section);
}
