// Application entry point
import { qs, isValidEmail } from './utils.js';
import { setupMobileMenu, setupMenuFilters, setupGalleryLightbox } from './ui.js';

function setupContactForm() {
  const form = qs('#contact-form');
  const feedback = qs('#form-feedback');
  if (!form || !feedback) return;

  form.addEventListener('submit', event => {
    event.preventDefault();
    const name = qs('#name').value.trim();
    const email = qs('#email').value.trim();
    const message = qs('#message').value.trim();

    if (!name || !email || !message) {
      feedback.textContent = 'Please complete all fields before sending.';
      feedback.style.color = '#b54735';
      return;
    }
    if (!isValidEmail(email)) {
      feedback.textContent = 'Please enter a valid email address.';
      feedback.style.color = '#b54735';
      qs('#email').focus();
      return;
    }

    // Demo behavior: no backend is connected, so the form is not actually emailed.
    feedback.textContent = `Thank you, ${name}! Your message has been checked successfully.`;
    feedback.style.color = '#263f35';
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setupMobileMenu();
  setupMenuFilters();
  setupGalleryLightbox();
  setupContactForm();
});
