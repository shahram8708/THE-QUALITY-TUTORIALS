// assets/js/data-loader.js
import { BASE_PATH } from './path-config.js';

const fallbackData = {
  courses: [
    { id: 'secondary-support', title: 'General Secondary Education Support', icon: 'bi bi-journal-bookmark-fill', targetGrades: 'Senior and Higher Secondary', overview: 'Our Secondary Support Program gives Class 8, 9, and 10 students a strong academic foundation across core subjects. With focused attention in small batches, students get the individual guidance they need to build confidence and score higher in their board exams.', ctaText: 'Request Details', ctaLink: 'pages/courses.html#course-secondary-support', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80', alt: 'Academic planning desk and books' },
    { id: 'small-group-learning', title: 'Small Group Learning', icon: 'bi bi-people-fill', targetGrades: 'School learners', overview: 'Small batch sizes mean every student gets noticed. Our group sessions encourage active participation, healthy competition, and peer learning, a proven combination for faster concept clarity and better retention.', ctaText: 'Talk to Team', ctaLink: 'pages/courses.html#course-small-group-learning', image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80', alt: 'Students in discussion session' },
    { id: 'exam-readiness', title: 'Exam Readiness Guidance', icon: 'bi bi-clipboard2-check-fill', targetGrades: 'Secondary levels', overview: 'From SSC and HSC board prep to internal test series, our Exam Readiness program equips students with structured revision plans, past paper practice, and time management strategies that directly translate to higher marks.', ctaText: 'Get Guidance', ctaLink: 'pages/courses.html#course-exam-readiness', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80', alt: 'Student writing in classroom' },
    { id: 'parent-consult', title: 'Parent Consultation and Enquiry', icon: 'bi bi-chat-dots-fill', targetGrades: 'Parents and students', overview: 'We believe education is a family decision. Our parent consultation sessions help families understand the right academic path for their child with honest guidance, no pressure, and complete transparency about our approach and fee structure.', ctaText: 'Contact Now', ctaLink: 'pages/contact.html', image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80', alt: 'Consultation meeting setup' },
    { id: 'access-friendly', title: 'Accessibility Friendly Facility', icon: 'bi bi-universal-access-circle', targetGrades: 'On site visitors', overview: 'Every student deserves access to quality education. Our center is equipped with wheelchair accessible entry, seating, and facilities because learning should never be limited by physical barriers.', ctaText: 'Plan Visit', ctaLink: 'pages/contact.html', image: 'https://images.unsplash.com/photo-1472289065668-ce650ac443d2?auto=format&fit=crop&w=1200&q=80', alt: 'Accessible learning environment concept' }
  ],
  testimonials: [
    { name: 'Priya Sharma', grade: 'Parent of Class 10 student', exam: 'SSC Board 2024', year: '2024', quote: 'My daughter struggled with Mathematics for years. After joining The Quality Tutorials, her confidence completely transformed. She scored 88 in her board exams and we could not be happier. The personal attention the teachers give is truly remarkable.', image: 'assets/img/avatars/parent-avatar.svg', avatarIcon: 'bi bi-person-fill' },
    { name: 'Rahul Mehta', grade: 'Class 12 student', exam: 'HSC Board 2024', year: '2024', quote: 'I was very stressed about my board exams but the structured revision sessions here made all the difference. The teachers are patient, the batches are small so you can always ask doubts, and the environment feels like a second home.', image: 'assets/img/avatars/boy-avatar.svg', avatarIcon: 'bi bi-person-fill' },
    { name: 'Sunita Nair', grade: 'Parent of Class 9 student', exam: 'Enrolled 2023', year: '2023', quote: 'We live nearby in Malabar Hill and were looking for a reliable coaching center. The Quality Tutorials exceeded our expectations. The teachers know each student by name, track their progress, and communicate openly with parents. Highly recommend.', image: 'assets/img/avatars/girl-avatar.svg', avatarIcon: 'bi bi-person-fill' }
  ],
  faqs: [
    { id: 'general-1', category: 'general', question: 'Where is The Quality Tutorials located', answer: 'Ground Floor, DX 464, Nepean Sea Road, Simla Nagar, Malabar Hill, Mumbai, Maharashtra 400026.' },
    { id: 'general-2', category: 'general', question: 'How can we contact the center quickly', answer: 'Call +91 8689896164 or message on WhatsApp +91 8689896164.' },
    { id: 'general-4', category: 'general', question: 'Does the center support accessibility', answer: 'Yes. Our center provides wheelchair accessible entrance, seating, and toilet facilities to ensure an inclusive learning environment.' },
    { id: 'general-6', category: 'general', question: 'Do you publish complete curriculum online', answer: 'Yes, we are transparent about what we teach. Our programs cover core subjects for Class 8 to 12 including Mathematics, Science, English, Social Studies, and Commerce streams. For the latest batch schedule and updated fee structure, call or WhatsApp us at +91 8689896164, we respond quickly.' },
    { id: 'general-new-1', category: 'general', question: 'What is the batch size at The Quality Tutorials', answer: 'We keep our batches intentionally small so every student gets individual attention. This is one of the core reasons our students consistently perform well in board exams. Contact us to know the current batch size and available slots.' },
    { id: 'general-new-2', category: 'general', question: 'How do I enroll my child', answer: 'Enrollment is simple. Call or WhatsApp us at +91 8689896164, share your child\'s current grade and subjects needed, and we will guide you through the next steps. You can also visit us directly at our Malabar Hill center.' },
    { id: 'course-1', category: 'courses', question: 'Which subjects are currently available', answer: 'We currently offer tutoring for Mathematics, Science Physics, Chemistry, Biology, English, and Commerce subjects for secondary and higher secondary students. Batches are organized by grade level. Call us to confirm current batch availability for your child\'s class.' },
    { id: 'course-2', category: 'courses', question: 'Are fee details available on this website', answer: 'Our fees are affordable and transparent. The exact amount depends on the subject combination and batch type selected. We share full fee details during your first enquiry, no hidden charges, ever. Call or WhatsApp us to get the current fee structure.' },
    { id: 'course-3', category: 'courses', question: 'Can we request a WhatsApp callback', answer: 'Yes. Use the WhatsApp button and share your name, class level and requirement for a callback.' },
    { id: 'course-4', category: 'courses', question: 'Do you provide support for senior secondary learners', answer: 'Yes. We provide focused support for higher secondary students with syllabus aligned teaching for SSC and HSC board expectations.' },
    { id: 'course-5', category: 'courses', question: 'How can we trust the center before enrolling', answer: 'Families choose us for our consistent results, transparent communication, and personal attention in every batch. You can speak with us directly and visit the center before enrollment.' },
    { id: 'course-6', category: 'courses', question: 'Can parents visit the center directly', answer: 'Yes. Parents are welcome to visit us at our Malabar Hill center and discuss academic needs before finalizing admission.' }
  ],
  gallery: [
    { src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80', alt: 'Desk with documents and a pen', category: 'classroom', caption: 'Learning planning visual' },
    { src: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80', alt: 'Students in a classroom setting', category: 'classroom', caption: 'Classroom atmosphere visual' },
    { src: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1200&q=80', alt: 'Students discussing study material', category: 'classroom', caption: 'Collaborative learning visual' },
    { src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80', alt: 'Student writing notes', category: 'study', caption: 'Focused study visual' },
    { src: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80', alt: 'Notebook and study desk', category: 'study', caption: 'Study tools visual' },
    { src: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=80', alt: 'Books stacked in a learning area', category: 'study', caption: 'Resource focused visual' },
    { src: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80', alt: 'People in conversation', category: 'event', caption: 'Parent enquiry visual' },
    { src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80', alt: 'Group around a table', category: 'event', caption: 'Mentorship conversation visual' }
  ],
  stats: [
    { label: 'Students Mentored', value: 200, suffix: '+' },
    { label: 'Star Rating', value: 48, suffix: '/5' },
    { label: 'Parent Reviews', value: 60, suffix: '+' },
    { label: 'Years of Excellence', value: 5, suffix: '+' }
  ]
};

/** Escapes user-facing strings before inserting them into innerHTML. */
export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Loads JSON from the data folder with consistent error handling. */
async function loadJson(fileName) {
  try {
    const response = await fetch(new URL(`../../data/${fileName}`, import.meta.url));
    if (!response.ok) throw new Error(`Unable to load ${fileName}`);
    return response.json();
  } catch {
    const key = fileName.replace('.json', '');
    return fallbackData[key] || [];
  }
}

/** Renders course cards into the requested container. */
export async function renderCourseCards(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  try {
    const courses = await loadJson('courses.json');
    container.innerHTML = courses.map((course) => `
      <div class="col-lg-4 col-md-6">
        <article class="card course-card h-100 card-hover-lift" id="course-${escapeHtml(course.id)}">
          <img src="${escapeHtml(course.image)}" class="card-img-top course-card__image" alt="${escapeHtml(course.alt)}" loading="lazy">
          <div class="card-body">
            <div class="course-card__icon"><i class="${escapeHtml(course.icon)}"></i></div>
            <span class="badge text-bg-primary mb-2">${escapeHtml(course.targetGrades)}</span>
            <h3 class="course-card__title">${escapeHtml(course.title)}</h3>
            <p class="course-card__text">${escapeHtml(course.overview)}</p>
            <a href="${escapeHtml(BASE_PATH + course.ctaLink)}" class="btn btn-outline-primary" aria-label="${escapeHtml(course.ctaText)}">${escapeHtml(course.ctaText)}</a>
          </div>
        </article>
      </div>
    `).join('');
    const skeleton = document.getElementById('courses-skeleton');
    if (skeleton) skeleton.hidden = true;
  } catch (error) {
    console.error(error);
    container.innerHTML = '<div class="col-12"><div class="alert alert-danger">Unable to load courses right now.</div></div>';
  }
}

/** Renders testimonial slides and carousel indicators. */
export async function renderTestimonials(containerId) {
  const carousel = document.getElementById(containerId);
  if (!carousel) return;

  try {
    const testimonials = await loadJson('testimonials.json');
    const indicators = document.getElementById('testimonial-indicators');
    const slides = document.getElementById('testimonial-slides');
    if (!indicators || !slides) return;

    indicators.innerHTML = testimonials.map((item, index) => `
      <button type="button" data-bs-target="#${containerId}" data-bs-slide-to="${index}" class="${index === 0 ? 'active' : ''}" ${index === 0 ? 'aria-current="true"' : ''} aria-label="Slide ${index + 1}"></button>
    `).join('');

    slides.innerHTML = testimonials.map((item, index) => `
      <div class="carousel-item ${index === 0 ? 'active' : ''}">
        <div class="container">
            <div class="testimonial-card testimonial-card--wide mx-auto">
            <div class="testimonial-card__avatar-wrap mx-auto mb-3">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" class="testimonial-card__avatar" width="96" height="96" loading="lazy">
              <span class="testimonial-card__avatar-badge" aria-hidden="true"><i class="${escapeHtml(item.avatarIcon || 'bi bi-person-circle')}"></i></span>
            </div>
            <i class="bi bi-quote testimonial-card__quote-icon"></i>
            <p class="testimonial-card__quote">${escapeHtml(item.quote)}</p>
            <h3 class="testimonial-card__name">${escapeHtml(item.name)}</h3>
            <p class="testimonial-card__meta">${escapeHtml(item.grade)} · ${escapeHtml(item.exam)} · ${escapeHtml(item.year)}</p>
          </div>
        </div>
      </div>
    `).join('');
  } catch (error) {
    console.error(error);
  }
}

/** Renders FAQ items into a Bootstrap accordion. */
export async function renderFAQs(containerId, category = 'general') {
  const container = document.getElementById(containerId);
  if (!container) return;

  try {
    const faqs = await loadJson('faqs.json');
    const filtered = faqs.filter((item) => item.category === category);
    container.id = containerId;
    container.innerHTML = filtered.map((item, index) => `
      <div class="accordion-item">
        <h2 class="accordion-header" id="heading-${containerId}-${index}">
          <button class="accordion-button ${index === 0 ? '' : 'collapsed'}" type="button" data-bs-toggle="collapse" data-bs-target="#collapse-${containerId}-${index}" aria-expanded="${index === 0 ? 'true' : 'false'}" aria-controls="collapse-${containerId}-${index}">${escapeHtml(item.question)}</button>
        </h2>
        <div id="collapse-${containerId}-${index}" class="accordion-collapse collapse ${index === 0 ? 'show' : ''}" aria-labelledby="heading-${containerId}-${index}" data-bs-parent="#${containerId}">
          <div class="accordion-body">${escapeHtml(item.answer)}</div>
        </div>
      </div>
    `).join('');
  } catch (error) {
    console.error(error);
    container.innerHTML = '<div class="alert alert-danger">Unable to load FAQs right now.</div>';
  }
}

/** Renders the gallery grid from the JSON data source. */
export async function renderGallery(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  try {
    const galleryItems = await loadJson('gallery.json');
    container.innerHTML = galleryItems.map((item, index) => `
      <figure class="gallery-item" data-category="${escapeHtml(item.category)}" data-index="${index}" tabindex="0" role="button" aria-label="Open gallery image ${escapeHtml(item.caption)}">
        <img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" data-src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt)}" loading="lazy">
        <figcaption class="gallery-item__overlay">
          <div>
            <i class="bi bi-zoom-in"></i>
            <div class="gallery-item__caption">${escapeHtml(item.caption)}</div>
          </div>
        </figcaption>
      </figure>
    `).join('');
  } catch (error) {
    console.error(error);
    container.innerHTML = '<div class="alert alert-danger">Unable to load the gallery right now.</div>';
  }
}

/** Loads stat data and updates the stat cards on the page. */
export async function loadStats() {
  try {
    const stats = await loadJson('stats.json');
    const cards = Array.from(document.querySelectorAll('.stats-counter__card'));
    cards.forEach((card, index) => {
      const stat = stats[index];
      if (!stat) return;
      const number = card.querySelector('[data-counter]');
      const label = card.querySelector('p');
      if (number) {
        number.dataset.counter = String(stat.value);
        number.dataset.suffix = stat.suffix || '';
      }
      if (label) label.textContent = stat.label;
    });
  } catch (error) {
    console.error(error);
  }
}
