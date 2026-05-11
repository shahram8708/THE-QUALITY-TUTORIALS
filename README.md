# 🎓 KAM CLASSES

> **Shaping Confident Learners for Strong Results** — a fully static, component-driven coaching institute website built for KAM CLASSES, Whitefield, Bengaluru.

[![Website](https://img.shields.io/website?url=https%3A%2F%2Fkamclasses.vercel.app&label=Live%20Site&style=flat-square)](https://kamclasses.vercel.app)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=flat-square&logo=vercel)](https://kamclasses.vercel.app)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.3-7952B3?style=flat-square&logo=bootstrap&logoColor=white)](https://getbootstrap.com)
[![Vanilla JS](https://img.shields.io/badge/JavaScript-ES%20Modules-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)
[![License](https://img.shields.io/badge/License-Not%20Specified-lightgrey?style=flat-square)](#license)
[![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![Last Commit](https://img.shields.io/badge/Last%20Updated-May%202026-blue?style=flat-square)](https://github.com)

---

## Table of Contents

1. [About the Project](#about-the-project)
2. [Key Features](#key-features)
3. [Tech Stack](#tech-stack)
4. [Project Structure](#project-structure)
5. [Getting Started](#getting-started)
   - [Prerequisites](#prerequisites)
   - [Installation](#installation)
   - [Environment Variables](#environment-variables)
   - [Running the Project](#running-the-project)
6. [Usage](#usage)
7. [API Documentation](#api-documentation)
8. [Configuration](#configuration)
9. [Testing](#testing)
10. [Deployment](#deployment)
11. [Contributing](#contributing)
12. [Roadmap](#roadmap)
13. [License](#license)
14. [Acknowledgements](#acknowledgements)
15. [Contact / Author](#contact--author)

---

## About the Project

KAM CLASSES has been quietly doing its best work in Whitefield, Bengaluru for 5 years, with maximum 10 student batches, experienced faculty, and a philosophy that puts concept clarity before cramming. This website is the digital front door for that institute: a place where families discover programs, browse the gallery, read real student testimonials, and make an inquiry without friction.

The site has no backend, no database, no build pipeline, and no Node.js required. Every piece of content lives in clean JSON files, every shared UI block is a reusable HTML fragment, and the entire JavaScript layer is written as native ES modules that wire everything together at runtime. It is lean by design, fast by default, and deployable anywhere that can serve static files.

The target audience is parents and students in Bengaluru's eastern corridor who are researching coaching options for IIT JEE, NEET, KCET, Olympiad, and board exam preparation. What makes this project interesting is how much polish — skeleton loaders, animated counters, a gallery lightbox with keyboard navigation, a WhatsApp inquiry flow — it delivers without a single npm install.

---

## Key Features

- **JSON-driven content rendering** — courses, FAQs, gallery items, testimonials, and stats all load from flat JSON files, making content updates possible without touching a single line of HTML.
- **Runtime component injection** — the navbar, footer, announcement banner, and CTA strip are loaded as separate HTML fragments at page load, with inline fallbacks if the network fetch fails.
- **Animated stats counter** — the achievement numbers (5+ years, 500+ students) count up from zero when they scroll into view, powered by `IntersectionObserver` and a cubic-ease animation loop.
- **Filterable gallery with lightbox** — visitors can filter images by Classrooms, Study Areas, or Events, click any photo to open a full-screen lightbox, and navigate with arrow keys or on-screen buttons.
- **WhatsApp-first inquiry flow** — the contact form validates all fields client-side (including a honeypot for bots), then constructs a pre-filled WhatsApp message and redirects the user directly to `wa.me`, so every inquiry lands in the institute's WhatsApp inbox immediately.
- **Sticky course sub-navigation** — the Courses page has a pill-style navigation bar that sticks below the navbar as users scroll through each program section.
- **Dismissible announcement banner with session memory** — the admissions banner at the top can be closed once and stays dismissed for the entire browser session via `sessionStorage`.
- **Responsive across all viewports** — layouts reflow cleanly at 576px, 768px, and 1200px breakpoints, with touch-friendly tap targets and a marquee animation on the banner for small screens.
- **Transparent-to-solid navbar transition** — the sticky navbar starts translucent with a glass-blur effect and transitions to a solid white background once the user scrolls past 60px.
- **Skeleton loading placeholders** — the course cards section renders shimmer placeholders while the JSON data fetches, preventing layout shift.
- **XSS-safe rendering** — all data rendered from JSON is passed through a dedicated `escapeHtml()` function before insertion into the DOM.
- **Full accessibility compliance** — skip-to-content link, ARIA labels on all interactive elements, `aria-current="page"` on the active nav link, and `:focus-visible` outlines throughout.
- **URL query-based course preselection** — the contact form reads a `?course=` query parameter and pre-selects the matching course, so "Inquire About NEET" buttons deep-link correctly to a pre-filled form.

---

## Tech Stack

### Frontend

| Technology | Version | Purpose |
|---|---|---|
| HTML5 | — | Semantic page structure across all five pages |
| CSS3 | — | Custom properties, clamp(), grid, keyframe animations |
| JavaScript | ES2020 (ESM) | All interactivity as native ES modules, no transpilation |
| Bootstrap | 5.3.3 | Responsive grid, navbar, carousel, modal, accordion, badges |
| Bootstrap Icons | 1.11.3 | Icon set used across UI (mortarboard, trophy, heart-pulse, etc.) |
| Google Fonts (Poppins) | 400 / 500 / 600 / 700 | Primary typeface across the entire site |

### External Services

| Service | Usage |
|---|---|
| Unsplash | Placeholder hero, course, gallery, and testimonial images |
| Google Maps Embed API | Embedded location map on Home and Contact pages |
| WhatsApp Business API (`wa.me`) | Floating action button and inquiry form redirect |

### Deployment

| Platform | Purpose |
|---|---|
| Vercel | Static site hosting at `https://kamclasses.vercel.app` |

---

## Project Structure

```
KAM-CLASSES-main/
├── index.html                          # Home page (hero, about, stats, courses, testimonials, FAQs, map)
│
├── pages/                              # Secondary pages
│   ├── about.html                      # Institute story, mission, vision, and why-choose section
│   ├── courses.html                    # All five program sections with sticky sub-nav
│   ├── gallery.html                    # Filterable image grid with lightbox modal
│   └── contact.html                    # Inquiry form + contact details + embedded map
│
├── components/                         # Reusable HTML fragments loaded at runtime
│   ├── navbar.html                     # Sticky navbar with {{basePath}} token for path resolution
│   ├── footer.html                     # Three-column footer (brand, links, contact)
│   ├── announcement-banner.html        # Dismissible top banner for admissions notice
│   ├── cta-strip.html                  # Call-to-action section used on multiple pages
│   ├── page-hero-banner.html           # Gradient hero used on all inner pages
│   ├── inquiry-form.html               # Standalone inquiry form HTML fragment
│   ├── course-card.html                # Template card used for course grid rendering
│   ├── testimonial-card.html           # Template card for testimonial carousel
│   └── faq-accordion.html              # Template item for Bootstrap accordion FAQs
│
├── data/                               # All editable content as JSON
│   ├── courses.json                    # Five course objects with title, icon, grades, overview, image
│   ├── faqs.json                       # 14 FAQ items split into 'general' and 'courses' categories
│   ├── gallery.json                    # 12 gallery items with src, alt, category (classroom/study/event)
│   ├── testimonials.json               # Five student/parent testimonials with quote, name, grade, year
│   └── stats.json                      # Four achievement stat objects (value + suffix + label)
│
├── assets/
│   ├── css/
│   │   ├── style.css                   # Global design tokens (CSS variables), typography, base styles
│   │   ├── components.css              # Styles for all shared components (cards, gallery, form, nav)
│   │   ├── animations.css              # Keyframe animations (fadeInUp, shimmer, pulse-whatsapp, bounce)
│   │   ├── responsive.css              # Breakpoint overrides at 576px, 768px, 1200px
│   │   └── pages/
│   │       ├── home.css                # Hero, about strip, skeleton loader, stats, section-why-choose
│   │       ├── courses.css             # Course section image sizing, sticky course sub-nav
│   │       ├── gallery.css             # Gallery modal sizing, filter button active state
│   │       └── contact.css             # Form field sizing, contact success/error states
│   │
│   ├── js/
│   │   ├── main.js                     # Entry point — boots page-specific behavior after components load
│   │   ├── path-config.js              # Exports BASE_PATH based on whether current page is in /pages/
│   │   ├── data-loader.js              # Fetches JSON and renders course cards, FAQs, gallery, testimonials
│   │   ├── components/
│   │   │   ├── loader.js               # Fetches HTML fragments and injects them into [data-component] slots
│   │   │   ├── navbar.js               # Scroll state toggle, active link detection, banner dismiss
│   │   │   ├── counter.js              # Animated count-up with cubic ease using IntersectionObserver
│   │   │   ├── carousel.js             # Bootstraps testimonials carousel after slides are rendered
│   │   │   ├── faq.js                  # FAQ accordion initialization hook
│   │   │   ├── form-validate.js        # Inquiry form validation + WhatsApp redirect logic
│   │   │   └── gallery-filter.js       # Filter buttons, lazy image load, lightbox open/nav, keyboard
│   │   └── pages/
│   │       ├── home.js                 # Page-specific hook (reserved for future home customizations)
│   │       ├── courses.js              # Page-specific hook (reserved for future courses customizations)
│   │       ├── gallery.js              # Page-specific hook (reserved for future gallery customizations)
│   │       └── contact.js              # Page-specific hook (reserved for future contact customizations)
│   │
│   └── img/
│       └── logo.jpeg                   # KAM CLASSES logo used in navbar, footer, and OG meta tags
│
└── README.md                           # This file
```

---

## Getting Started

### Prerequisites

This is a zero-dependency static website. You do not need Node.js, Python, or any package manager. All you need is a way to serve files over HTTP (not just open them as `file://` paths), because the JavaScript module imports and JSON fetch calls require an HTTP server.

| Tool | Version | Purpose | Install |
|---|---|---|---|
| Any static HTTP server | Any | Serve the site locally | Options listed below |
| A modern browser | Chrome 90+ / Firefox 88+ / Safari 14+ | ES modules + `IntersectionObserver` support | — |

Choose one of these local server options:

**Option A — VS Code Live Server (recommended for beginners)**
Install the [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) in VS Code, then click "Go Live" in the status bar.

**Option B — Python (built into most systems)**
```bash
python3 -m http.server 8080
```

**Option C — Node.js `serve` package**
```bash
npx serve .
```

**Option D — PHP (built into macOS and most Linux)**
```bash
php -S localhost:8080
```

### Installation

1. Clone the repository:

```bash
git clone https://github.com/shahram8708/KAM-CLASSES.git
```

2. Move into the project directory:

```bash
cd KAM-CLASSES
```

3. Start a local HTTP server. For example, using Python:

```bash
python3 -m http.server 8080
```

4. Open your browser and go to:

```
http://localhost:8080
```

That's it. There is no `npm install`, no build step, no compilation. The site is ready.

### Environment Variables

This project has no `.env` file and requires no environment variables. All configuration is either hardcoded in the HTML/JS source or sourced from public CDNs.

The following external services are used without API keys (they are all publicly accessible or embedded):

| Service | Configuration | Where it lives |
|---|---|---|
| Google Maps Embed | Public embed URL (no key required for basic embeds) | `index.html` and `pages/contact.html` |
| WhatsApp Business | Phone number `+91 9999999999` hardcoded in all `wa.me` links | `index.html`, all `pages/*.html`, `components/footer.html`, `components/loader.js` |
| Unsplash Images | Public CDN URLs, no authentication needed | `data/gallery.json`, `data/courses.json`, `data/testimonials.json`, inline in `pages/*.html` |
| Google Fonts | CDN link tag, no key required | `<head>` of every HTML page |

If you fork this project for a different institute, update the phone number and WhatsApp links across the codebase. 

### Running the Project

**Development (local preview):**

```bash
cd KAM-CLASSES
python3 -m http.server 8080
# Visit http://localhost:8080
```

**With VS Code Live Server:**

Open the project folder in VS Code, then click the "Go Live" button in the bottom-right status bar. It auto-reloads on any file save.

**With Node.js serve:**

```bash
npx serve . --port 8080
# Visit http://localhost:8080
```

There is no production build command. The source files are the production files. Deploy by uploading the folder as-is to any static host.

---

## Usage

### Browsing the Site

Open `index.html` in your browser (via a local HTTP server). The home page renders the full experience: hero section, about strip, animated stat counters, course cards loaded from `data/courses.json`, a testimonial carousel, FAQs loaded from `data/faqs.json`, and an embedded Google Map.

### Updating Course Content

Edit `data/courses.json`. Each course object looks like this:

```json
{
  "id": "neet",
  "title": "NEET Preparation",
  "icon": "bi bi-heart-pulse-fill",
  "targetGrades": "Grade 11 & 12",
  "overview": "Focused Biology, Physics and Chemistry coaching aligned to the NEET syllabus...",
  "ctaText": "Know More",
  "ctaLink": "pages/courses.html#course-neet",
  "image": "https://images.unsplash.com/...",
  "alt": "NEET biology and chemistry preparation session at KAM CLASSES"
}
```

Save the file and refresh the browser. The course cards on the home page re-render automatically.

### Adding Gallery Images

Edit `data/gallery.json`. Each item uses one of three categories: `classroom`, `study`, or `event`.

```json
{
  "src": "https://your-image-url.jpg",
  "alt": "Descriptive alt text for accessibility",
  "category": "classroom",
  "caption": "Caption shown in the lightbox"
}
```

### Adding FAQs

Edit `data/faqs.json`. Use `"category": "general"` for FAQs shown on the home page, and `"category": "courses"` for those shown on the Courses page.

```json
{
  "id": "general-9",
  "category": "general",
  "question": "Do you offer online classes?",
  "answer": "Currently all programs are conducted offline at our Whitefield center."
}
```

### Submitting an Inquiry

Fill out the form on `pages/contact.html` with a valid name, 10-digit Indian mobile number, grade selection, and course selection. On submit, the form validates all fields, builds a structured WhatsApp message, and redirects the browser to:

```
https://wa.me/919999999999?text=<URL-encoded message>
```

The pre-built message format looks like:

```
*New Admission Inquiry - KAM CLASSES*

*Student Name:* Rahul Sharma
*Mobile Number:* 9876543210
*Grade:* Grade 11
*Course Interest:* IIT JEE
*Message:* Interested in the two-year program

_Please contact me regarding admission and counseling._
```

### Linking Directly to a Course Inquiry

Any course-specific "Inquire" button uses a query parameter:

```
pages/contact.html?course=iit-jee
pages/contact.html?course=neet
pages/contact.html?course=kcet
pages/contact.html?course=olympiad
pages/contact.html?course=board
```

The `initFormValidation()` function reads this parameter on load and pre-selects the matching option in the course dropdown.

---

## API Documentation

This is a static website with no server-side API. The only "API" interaction is a client-side `fetch` to local JSON files.

### Internal Data Fetches

All calls originate from `assets/js/data-loader.js` using `fetch()` with a URL resolved relative to the module's own location.

| File fetched | Function | Used on |
|---|---|---|
| `data/courses.json` | `renderCourseCards(containerId)` | Home page (`#course-cards`) |
| `data/faqs.json` | `renderFAQs(containerId, category)` | Home page (`#faq-home`), Courses page (`#faq-courses`) |
| `data/gallery.json` | `renderGallery(containerId)` | Gallery page (`#gallery-grid`) |
| `data/testimonials.json` | `renderTestimonials(containerId)` | Home page (`#testimonials-carousel`) |
| `data/stats.json` | `loadStats()` | Home page (`.stats-counter__card` elements) |

All fetch calls fall back to inline `fallbackData` objects in `data-loader.js` if the network request fails, so the site renders correctly even when served directly from the filesystem.

### Component Loading

`assets/js/components/loader.js` fetches HTML fragments:

| Fragment file | Component name | Rendered into |
|---|---|---|
| `components/navbar.html` | `navbar` | `[data-component="navbar"]` |
| `components/footer.html` | `footer` | `[data-component="footer"]` |
| `components/announcement-banner.html` | `announcement-banner` | `[data-component="announcement-banner"]` |
| `components/cta-strip.html` | `cta-strip` | `[data-component="cta-strip"]` |
| `components/page-hero-banner.html` | `page-hero-banner` | `[data-component="page-hero-banner"]` |

Templates support `{{basePath}}`, `{{title}}`, and `{{breadcrumb}}` token replacement.

---

## Configuration

### Design Tokens

All visual design decisions live in CSS custom properties at the top of `assets/css/style.css`:

```css
:root {
  --color-primary: #1A237E;      /* Deep navy blue — primary brand color */
  --color-secondary: #0D47A1;    /* Slightly lighter blue — hover states */
  --color-accent: #FF6F00;       /* Amber orange — section underlines, icons, CTAs */
  --color-light-bg: #E8EAF6;     /* Soft indigo tint — why-choose section, FAQ headers */
  --color-footer-bg: #0D0D0D;    /* Near-black footer background */

  --font-primary: 'Poppins', sans-serif;
  --font-size-h1: clamp(2rem, 5vw, 3.5rem);
  --font-size-h2: clamp(1.5rem, 3vw, 2.25rem);

  --section-padding: 80px 0;
  --border-radius: 8px;
  --border-radius-lg: 16px;
  --shadow-sm: 0 2px 8px rgba(0,0,0,0.08);
  --transition: all 0.3s ease;
}
```

To rebrand for a different institute, update `--color-primary`, `--color-secondary`, and `--color-accent`. Everything else inherits from these three values.

### Path Resolution

`assets/js/path-config.js` exports a single constant:

```javascript
export const BASE_PATH = document.location.pathname.includes('/pages/') ? '../' : './';
```

This resolves asset paths correctly whether the current page is the root `index.html` or a page inside `pages/`. All HTML template tokens (`{{basePath}}`) and JS asset references use this value.

### WhatsApp Phone Number

The institute's WhatsApp number appears in multiple files. If this changes, update all occurrences of `9999999999` (10-digit) and `919999999999` (with country code):

| File | Context |
|---|---|
| `index.html` | WhatsApp FAB and contact section |
| `pages/contact.html` | Chat on WhatsApp button |
| `pages/about.html` | WhatsApp FAB |
| `pages/courses.html` | WhatsApp FAB |
| `pages/gallery.html` | WhatsApp FAB |
| `components/footer.html` | Footer WhatsApp button |
| `components/loader.js` | Template fallback strings |
| `components/announcement-banner.html` | Call number in banner text |
| `assets/js/components/form-validate.js` | `whatsAppNumber` constant |

### Announcement Banner Text

Edit `components/announcement-banner.html` to update the top-of-page admissions message:

```html
<span class="announcement-banner__text">
  5 Years in Business | IIT JEE · NEET · KCET · Olympiad · Board Exams | CBSE · ICSE · IGCSE · State Board | Free Demo Classes Available | Call: 9999999999
</span>
```

---

## Testing

No automated test suite is included in this project. The codebase has no testing framework, no test files, and no CI test runner configured.

**Manual testing checklist for any change:**

Open each of the five pages in a browser and verify:

1. The announcement banner appears and can be dismissed; refreshing the page (within the same session) keeps it dismissed.
2. The navbar scroll transition fires after scrolling 60px; the active link highlights correctly on each page.
3. On `index.html`: the course cards render from `data/courses.json`; the stats counter animates when scrolled into view; the testimonial carousel auto-plays and responds to prev/next controls; the FAQ accordion opens and closes correctly.
4. On `pages/courses.html`: the sticky sub-navigation pills scroll-link to the correct section; the FAQ accordion at the bottom loads course-category questions.
5. On `pages/gallery.html`: the filter buttons show and hide images by category; clicking an image opens the lightbox; previous/next navigation and keyboard arrow keys work; pressing Escape closes the modal.
6. On `pages/contact.html`: submitting with empty required fields shows inline error messages; an invalid phone number (not starting with 6, 7, 8, or 9, or not 10 digits) shows an error; a valid form redirects to a WhatsApp URL with the pre-built message.
7. On `pages/contact.html?course=neet`: the course dropdown pre-selects "NEET" on page load.

---

## Deployment

Because there is no build step and no server-side logic, this site deploys to any static host in one command.

### Deploy to Vercel (current setup)

The live site runs at `https://kamclasses.vercel.app`. To deploy your own fork:

1. Push the repository to GitHub.
2. Go to [vercel.com](https://vercel.com) and create a new project.
3. Import your GitHub repository.
4. Leave all build settings blank — Vercel will detect a static site automatically.
5. Set the root directory to the repository root (where `index.html` lives).
6. Click Deploy.

Vercel will assign a URL and re-deploy automatically on every push to the main branch.

### Deploy to Netlify

1. Push the repository to GitHub.
2. Go to [netlify.com](https://netlify.com) and create a new site from Git.
3. Leave the build command blank and set the publish directory to `.` (the root).
4. Click Deploy.

### Deploy to GitHub Pages

1. Push the repository to a GitHub repo named `<shahram8708>.github.io` or any repo with Pages enabled.
2. In repository Settings > Pages, set the source to the `main` branch and the `/` (root) folder.
3. GitHub Pages will serve `index.html` at the Pages URL.

> **Note:** GitHub Pages serves files over HTTPS, which is required for the `fetch()` calls to the JSON data files to work correctly. Avoid opening `index.html` directly from the filesystem (`file://` protocol) as JSON fetches will be blocked by browser CORS policies. The inline fallback data in `data-loader.js` ensures the site still renders in that case, but it is not the intended development setup.

### Manual Upload to Any Static Host

Just upload the entire project folder. Every file is self-contained. The canonical URLs in the `<link rel="canonical">` tags reference `kamclasses.vercel.app` — update those meta tags if you deploy to a different domain.

---

## Contributing

Pull requests are welcome. Here is how to get involved:

1. Fork the repository on GitHub.
2. Create a branch named after what you're changing:

```bash
git checkout -b feature/add-online-classes-page
```

3. Make your changes. Keep them focused — one branch, one concern.
4. Commit with a clear message:

```bash
git commit -m "feat: add online classes page with Zoom link support"
```

5. Push to your fork:

```bash
git push origin feature/add-online-classes-page
```

6. Open a Pull Request against the `main` branch of the original repo.

### Code Conventions

Follow the patterns already in the codebase:

- All JavaScript functions have a single-line JSDoc comment above them explaining what they do.
- HTML components use `{{tokenName}}` syntax for dynamic values.
- CSS uses the existing CSS custom properties (never hardcode a hex color directly).
- All interactive elements must have an `aria-label` attribute.
- All user-facing strings rendered from data must pass through `escapeHtml()` before going into the DOM.

### Reporting a Bug

Open a GitHub Issue and include:

- Which page the bug appears on (URL or filename)
- What browser and version you used
- What you expected to happen
- What actually happened
- Any error messages from the browser console

### Requesting a Feature

Open a GitHub Issue and describe the feature, which page it affects, and why it would benefit visitors. If you have a specific design idea, a rough sketch or mockup helps.

---

## Roadmap

Based on what exists in the current codebase, several natural next steps are visible:

- [ ] **Social media links** — the footer has Instagram, YouTube, and Facebook icon buttons, all currently pointing to `#`. Add real profile URLs.
- [ ] **Faculty profiles page** — the About page references "experienced faculty" but no individual profiles are shown. A dedicated faculty section with photos and bios would strengthen trust.
- [ ] **Results / achievements page** — the testimonials section references 2024 IIT JEE and NEET success but there is no dedicated results page. A structured list of past achievements with ranks would be compelling.
- [ ] **Online enquiry without WhatsApp dependency** — currently all form submissions redirect to WhatsApp. An email fallback (using a service like Formspree or EmailJS) would cover users who do not use WhatsApp.
- [ ] **Fee structure page or modal** — the FAQ honestly answers "contact us for current fees" but adding even a general fee range would reduce inbound calls for basic pricing questions.
- [ ] **Blog or study tips section** — a simple HTML-based article system (or integration with a headless CMS) would help with organic search visibility for terms like "IIT JEE tips Whitefield."
- [ ] **Page-specific JS hooks** — `assets/js/pages/home.js`, `contact.js`, `courses.js`, and `gallery.js` are all scaffolded but currently empty. These are ready for page-specific customizations without touching `main.js`.
- [x] **Component fallback system** — all components have inline fallback templates in `loader.js` for resilience when component HTML files cannot be fetched.
- [x] **Skeleton loaders** — course card section shows shimmer placeholders while data loads.
- [x] **Honeypot spam protection** — the inquiry form includes a hidden `website` field to catch bots.

---

## License

No license file was found in this repository. Without an explicit license, the source code is not open for reuse, modification, or redistribution under default copyright law. If you are the owner and want to make this project open source, add a `LICENSE` file to the repository root.

Suggested licenses for a project like this:

| License | What it allows |
|---|---|
| MIT | Anyone can use, copy, modify, and distribute — most permissive |
| GPL-3.0 | Use and modify freely, but derivative works must also be open source |
| CC BY-NC 4.0 | Non-commercial use with attribution — good for educational institution sites |

---

## Acknowledgements

This project is built on top of excellent open-source and freely available tools:

- [Bootstrap 5](https://getbootstrap.com/) — responsive layout system, components, and JavaScript utilities that do the heavy lifting without a framework.
- [Bootstrap Icons](https://icons.getbootstrap.com/) — the icon set used throughout the site (mortarboard, trophy, heart-pulse, award, geo-alt, and more).
- [Google Fonts — Poppins](https://fonts.google.com/specimen/Poppins) — the clean, rounded typeface that gives the site its friendly yet professional tone.
- [Unsplash](https://unsplash.com/) — free high-quality placeholder images used for the hero, course pages, gallery, and testimonials.
- [Vercel](https://vercel.com/) — zero-config static site hosting that makes deployment a single git push.
- [WhatsApp Business Platform](https://business.whatsapp.com/) — the `wa.me` deep-link API that powers the frictionless inquiry flow without any backend code.
- [Google Maps Platform](https://developers.google.com/maps/documentation/embed) — the embeddable map on the Home and Contact pages.

---

## Contact / Author

**KAM CLASSES**
🌐 [kamclasses.vercel.app](https://kamclasses.vercel.app)
🕐 Tuesday to Sunday, 9:00 AM to 8:00 PM | Monday Closed