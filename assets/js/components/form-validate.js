// assets/js/components/form-validate.js
/** Removes previous validation messages from the inquiry form. */
function clearErrors(form) {
  form.querySelectorAll('.is-invalid').forEach((field) => field.classList.remove('is-invalid'));
  form.querySelectorAll('.invalid-feedback').forEach((feedback) => {
    feedback.textContent = '';
  });
}

/** Shows a validation message for a specific form field. */
function showError(field, message) {
  field.classList.add('is-invalid');
  const feedback = field.parentElement?.querySelector('.invalid-feedback');
  if (feedback) feedback.textContent = message;
}

/** Validates a single form field and returns whether it is valid. */
function validateField(field) {
  const value = field.value.trim();
  if (field.name === 'name') return value.length >= 2 && value.length <= 60;
  if (field.name === 'phone') return /^[6-9]\d{9}$/.test(value);
  if (field.name === 'grade' || field.name === 'course') return value.length > 0;
  return true;
}

/** Prefills the course dropdown from the URL query string. */
function prefillCourseFromQuery(form) {
  const courseField = form.querySelector('#field-course');
  if (!courseField) return;
  const course = new URLSearchParams(window.location.search).get('course');
  if (course) courseField.value = course;
}

/** Builds a clean WhatsApp message from inquiry form values. */
function buildWhatsAppMessage(form) {
  const name = form.querySelector('#field-name')?.value.trim() || '';
  const phone = form.querySelector('#field-phone')?.value.trim() || '';
  const grade = form.querySelector('#field-grade')?.value.trim() || '';
  const courseSelect = form.querySelector('#field-course');
  const course = courseSelect?.selectedOptions?.[0]?.textContent?.trim() || '';
  const message = form.querySelector('#field-message')?.value.trim() || '';

  const lines = [
    '*New Admission Inquiry - KAM CLASSES*',
    '',
    `*Student Name:* ${name}`,
    `*Mobile Number:* ${phone}`,
    `*Grade:* ${grade}`,
    `*Course Interest:* ${course}`,
    `*Message:* ${message || 'N/A'}`,
    '',
    '_Please contact me regarding admission and counseling._'
  ];

  return lines.join('\n');
}

/** Initializes the inquiry form validation and WhatsApp redirect flow. */
export function initFormValidation() {
  const form = document.getElementById('inquiry-form');
  if (!form) return;

  prefillCourseFromQuery(form);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors(form);

    const honeypot = form.elements.website;
    if (honeypot && String(honeypot.value).trim().length > 0) return;

    const fields = Array.from(form.querySelectorAll('input[required], select[required]'));
    let isValid = true;

    fields.forEach((field) => {
      if (field.name === 'name' && field.value.trim().length < 2) {
        showError(field, 'Please enter your full name.');
        isValid = false;
        return;
      }
      if (field.name === 'name' && field.value.trim().length > 60) {
        showError(field, 'Name must be 60 characters or fewer.');
        isValid = false;
        return;
      }
      if (field.name === 'phone' && !/^[6-9]\d{9}$/.test(field.value.trim())) {
        showError(field, 'Enter a valid 10 digit mobile number starting with 6, 7, 8 or 9.');
        isValid = false;
        return;
      }
      if ((field.name === 'grade' || field.name === 'course') && !field.value.trim()) {
        showError(field, 'Please select a valid option.');
        isValid = false;
      }
    });

    if (!isValid) return;

    const submitButton = form.querySelector('.submit-button');
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = 'Redirecting to WhatsApp...';
    }

    const whatsAppNumber = '918660635160';
    const inquiryText = buildWhatsAppMessage(form);
    const whatsAppUrl = `https://wa.me/${whatsAppNumber}?text=${encodeURIComponent(inquiryText)}`;
    window.location.href = whatsAppUrl;
  });
}
