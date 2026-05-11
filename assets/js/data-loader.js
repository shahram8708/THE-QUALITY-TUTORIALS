// assets/js/data-loader.js
import { BASE_PATH } from './path-config.js';

const fallbackData = {
  courses: [
    { id: 'iit-jee', title: 'IIT JEE Preparation', icon: 'bi bi-lightbulb-fill', targetGrades: 'Grade 11 & 12', overview: 'A two-year integrated program for Physics, Chemistry and Mathematics that strengthens conceptual clarity, speed and advanced problem-solving for JEE Main and Advanced.', ctaText: 'Know More', ctaLink: 'pages/courses.html#course-iit-jee', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80', alt: 'IIT JEE classroom training at KAM CLASSES Whitefield' },
    { id: 'neet', title: 'NEET Preparation', icon: 'bi bi-heart-pulse-fill', targetGrades: 'Grade 11 & 12', overview: 'Focused Biology, Physics and Chemistry coaching aligned to the NEET syllabus with NCERT-first teaching, MCQ practice and timed tests.', ctaText: 'Know More', ctaLink: 'pages/courses.html#course-neet', image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=1200&q=80', alt: 'NEET biology and chemistry preparation session at KAM CLASSES' },
    { id: 'kcet', title: 'KCET Preparation', icon: 'bi bi-geo-alt-fill', targetGrades: 'Grade 11 & 12', overview: 'Karnataka CET coaching with state board alignment, past paper practice, rank strategy sessions and support for board exam preparation.', ctaText: 'Know More', ctaLink: 'pages/courses.html#course-kcet', image: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1200&q=80', alt: 'KCET preparation class at KAM CLASSES Whitefield' },
    { id: 'olympiad', title: 'Olympiad Foundation', icon: 'bi bi-award-fill', targetGrades: 'Grade 7 to 10', overview: 'Early competitive exposure through IMO, NSO, NTSE and science olympiad practice that builds logical reasoning and analytical thinking.', ctaText: 'Know More', ctaLink: 'pages/courses.html#course-olympiad', image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80', alt: 'Olympiad foundation learning environment at KAM CLASSES' },
    { id: 'board', title: 'Board Exam Excellence', icon: 'bi bi-journal-check', targetGrades: 'Grade 9 to 12', overview: 'Structured board exam coaching for CBSE, ICSE, IGCSE and State Board students who want strong marks while staying competitive exam ready.', ctaText: 'Know More', ctaLink: 'pages/courses.html#course-board', image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80', alt: 'Board exam excellence coaching at KAM CLASSES Whitefield' }
  ],
  testimonials: [
    { name: 'Harinandan', grade: 'Grade 12', exam: 'JEE, NEET and KCET', year: '2026', quote: 'KAM Classes in Whitefield is a reputed coaching institute that caters to students from school level CBSE and ICSE to competitive exams like JEE, NEET and KCET. The teachers simplify difficult concepts and ensure every student gets doubts clarified.', image: 'assets/img/avatars/boy-avatar.svg', avatarIcon: 'bi bi-gender-male' },
    { name: 'Adeeb', grade: 'Grade 12', exam: 'JEE and NEET', year: '2025', quote: 'Really good and a must take for students aiming to do well in studies and competitive exams. The faculty has strong knowledge and explains complex concepts in a simple way.', image: 'assets/img/avatars/boy-avatar.svg', avatarIcon: 'bi bi-gender-male' },
    { name: 'Ainesh Mohanthy', grade: 'Grade 11', exam: 'Competitive Exams', year: '2024', quote: 'I joined KAM Classes 4 months ago and I am enjoying my preparation for competitive exams. Manish sir explains concepts very well and makes difficult topics easy to understand.', image: 'assets/img/avatars/boy-avatar.svg', avatarIcon: 'bi bi-gender-male' },
    { name: 'Ryan', grade: 'Grade 12', exam: 'IIT JEE', year: '2025', quote: 'Very good learning environment for JEE. Classes are taken by an experienced teacher. Coaching includes board exam support, and we get ample questions for class practice and homework.', image: 'assets/img/avatars/boy-avatar.svg', avatarIcon: 'bi bi-gender-male' },
    { name: 'Shreeansh Kumar', grade: 'Grade 12', exam: 'IIT JEE', year: '2026', quote: 'I had a very good experience for JEE preparation. Challenging and conceptual topics, along with detailed question discussions, helped me build deep understanding and rectify mistakes.', image: 'assets/img/avatars/boy-avatar.svg', avatarIcon: 'bi bi-gender-male' },
    { name: 'Pranav', grade: 'Grade 12', exam: 'School and Competitive Exams', year: '2024', quote: 'KAM Classes helped me a lot in preparing for exams. I recommend KAM for school and competitive exams as it helped me overcome major academic hurdles.', image: 'assets/img/avatars/boy-avatar.svg', avatarIcon: 'bi bi-gender-male' },
    { name: 'Rohan', grade: 'Grade 12', exam: 'Competitive Exams', year: '2025', quote: 'I enrolled in KAM Classes for upcoming competitive exams and my experience has been positive. The faculty follows a student centric approach and Manish sir gives dedicated personal support.', image: 'assets/img/avatars/boy-avatar.svg', avatarIcon: 'bi bi-gender-male' },
    { name: 'Umang', grade: 'Grade 12', exam: 'IIT JEE, NEET and State Exams', year: '2023', quote: 'It is very beneficial for students preparing for IIT JEE, NEET and other state exams. Teachers are supportive and provide proper guidance to crack examinations.', image: 'assets/img/avatars/boy-avatar.svg', avatarIcon: 'bi bi-gender-male' },
    { name: 'Dripto', grade: 'Grade 7', exam: 'Olympiad', year: '2024', quote: 'Very good tuition centre. They provide personalized care, regular exams with evaluations and targeted Olympiad preparation.', image: 'assets/img/avatars/boy-avatar.svg', avatarIcon: 'bi bi-gender-male' },
    { name: 'Tanisi (Parent)', grade: 'Grade 10', exam: 'NEET Foundation', year: '2026', quote: 'I joined my daughter to KAM Classes in October and she showed clear score improvement within three months. Teachers give individual attention, regular tests and guidance. The progress made us continue her medical preparation with confidence.', image: 'assets/img/avatars/girl-avatar.svg', avatarIcon: 'bi bi-gender-female' },
    { name: 'Aditya (Parent)', grade: 'Grade 9', exam: 'School and Competitive Exams', year: '2025', quote: 'Great place to learn and stay motivated. Teachers explain clearly, support every student and take doubts seriously. The environment helps students stay consistent and confident for exams.', image: 'assets/img/avatars/parent-avatar.svg', avatarIcon: 'bi bi-people-fill' },
    { name: 'Hari', grade: 'Grade 11', exam: 'JEE, NEET and KCET', year: '2023', quote: 'KAM Classes in Whitefield is a reputed coaching institute for school and competitive exam preparation. Dedicated teachers simplify hard concepts and ensure doubts are resolved.', image: 'assets/img/avatars/boy-avatar.svg', avatarIcon: 'bi bi-gender-male' },
    { name: 'Atharv', grade: 'Grade 11', exam: 'Academic and Competitive Exams', year: '2024', quote: 'I had an exceptional experience at KAM Classes. Teachers are knowledgeable and supportive, tests and feedback sessions track progress well, and personalized attention has improved my confidence and understanding.', image: 'assets/img/avatars/boy-avatar.svg', avatarIcon: 'bi bi-gender-male' }
  ],
  faqs: [
    { id: 'general-1', category: 'general', question: 'What grades do you accept?', answer: 'We accept students from Grade 7 to Grade 12 across competitive exam and board preparation programs.' },
    { id: 'general-2', category: 'general', question: 'Do you offer crash courses?', answer: 'Yes. Crash courses are available for NEET and IIT JEE during revision seasons and before major exam windows.' },
    { id: 'general-3', category: 'general', question: 'What are the batch timings?', answer: 'Our regular batch timings are Morning 7:00 to 9:00 AM and Evening 5:00 to 8:00 PM, with schedules adjusted for specific programs when needed.' },
    { id: 'general-4', category: 'general', question: 'How do I book a free counseling session?', answer: 'You can call us, send a WhatsApp message or submit the contact form to book a free counseling session with our team.' },
    { id: 'general-5', category: 'general', question: 'Is study material provided?', answer: 'Yes. Every enrolled student receives in-house study material, practice sheets and test papers tailored to the program.' },
    { id: 'general-6', category: 'general', question: 'What is the batch size?', answer: 'Our batches are intentionally small, with a maximum of 10 students so that faculty can provide focused attention.' },
    { id: 'general-7', category: 'general', question: 'Which boards do you teach?', answer: 'We teach CBSE, ICSE, IGCSE and State Board students with board specific support built into the program.' },
    { id: 'general-8', category: 'general', question: 'Do you offer free demo classes?', answer: 'Yes. Families can book a free demo class to understand our teaching style before enrolling.' },
    { id: 'course-1', category: 'courses', question: 'How long is the IIT JEE program?', answer: 'Our IIT JEE program is structured as a two-year integrated course for Grade 11 and 12 students, with weekly tests and revision cycles built into the schedule.' },
    { id: 'course-2', category: 'courses', question: 'What is the fee structure?', answer: 'Fee structure depends on the program and batch format. Please contact us for current admission details and counseling guidance.' },
    { id: 'course-3', category: 'courses', question: 'Are crash courses available?', answer: 'Yes. We offer crash courses for IIT JEE and NEET during revision periods to help students strengthen key topics efficiently.' },
    { id: 'course-4', category: 'courses', question: 'Do you provide mock tests?', answer: 'Yes. Every major program includes topic-wise tests, full-length mock tests and performance reviews to track progress.' },
    { id: 'course-5', category: 'courses', question: 'Can students join mid-year?', answer: 'In many cases, yes. We assess the student’s current level first and then recommend the most suitable batch and support plan.' },
    { id: 'course-6', category: 'courses', question: 'Do you support board exam preparation along with competitive exams?', answer: 'Yes. Our teaching model supports board exam preparation alongside IIT JEE, NEET and KCET so students can keep both goals on track.' }
  ],
  gallery: [
    { src: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80', alt: 'Students sitting together in a classroom study session', category: 'classroom', caption: 'Classroom study session' },
    { src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80', alt: 'Students attending a classroom lecture and writing notes', category: 'classroom', caption: 'Lecture with note taking' },
    { src: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1200&q=80', alt: 'Students solving questions together during class practice', category: 'classroom', caption: 'Class practice discussion' },
    { src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80', alt: 'Student writing notes during a focused lesson', category: 'classroom', caption: 'Focused lesson notes' },
    { src: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80', alt: 'Study desk with notebook and reading material', category: 'study', caption: 'Study desk with notes' },
    { src: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=80', alt: 'Books arranged in a quiet reading area for study', category: 'study', caption: 'Quiet reading area' },
    { src: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80', alt: 'Student reading and studying at a desk', category: 'study', caption: 'Individual study time' },
    { src: 'https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?auto=format&fit=crop&w=1200&q=80', alt: 'Library style table setup for reading and revision', category: 'study', caption: 'Library style revision space' },
    { src: 'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?auto=format&fit=crop&w=1200&q=80', alt: 'Students working together with laptops in a study workshop', category: 'event', caption: 'Group study workshop' },
    { src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80', alt: 'Students learning together in a guided academic discussion', category: 'event', caption: 'Guided academic discussion' },
    { src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80', alt: 'Students reviewing notebooks and discussing answers together', category: 'event', caption: 'Test review discussion' },
    { src: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80', alt: 'Student mentoring and study support session with note writing', category: 'event', caption: 'Mentored study support' }
  ],
  stats: [
    { label: 'Years in Business', value: 5, suffix: '+' },
    { label: 'Batches Completed', value: 50, suffix: '+' },
    { label: 'Subjects Covered', value: 5, suffix: '+' },
    { label: 'Students Guided', value: 500, suffix: '+' }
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
