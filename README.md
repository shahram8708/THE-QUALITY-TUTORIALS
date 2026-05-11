<!-- README.md -->
# KAM CLASSES Website

This project is a static, Bootstrap 5 powered website for KAM CLASSES in Whitefield, Bengaluru.

## Folder Structure

The site is organized as follows:

- `index.html` for the home page
- `pages/` for the secondary pages
- `components/` for reusable HTML fragments loaded at runtime
- `assets/css/` for the global, component, animation, responsive and page specific styles
- `assets/js/` for the shared loaders, renderers and page behavior modules
- `assets/img/` for generated logo, hero, course, gallery, testimonial, about and og images
- `data/` for courses, testimonials, FAQs, gallery items and statistics

## Running the Site

Use any static server or the VS Code Live Server extension to open `index.html`.

The key interactive features are:

- dismissible announcement banner with session storage persistence
- sticky navbar with scroll state and active link detection
- course cards, testimonials, FAQs, gallery and stats rendered from JSON data
- gallery filtering and lightbox navigation
- inquiry form validation with rate limiting and course preselection

## Brand Assets

The logo is provided as `assets/img/logo.jpeg` and the image set is generated to match the content structure required by the PRD.
