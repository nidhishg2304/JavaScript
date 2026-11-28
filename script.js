// 1. Dark / Light Mode Toggle
const themeBtn = document.getElementById('theme-toggle');

themeBtn.addEventListener('click', () => {
  const isLight = document.body.classList.toggle('light-mode');
  themeBtn.textContent = isLight ? 'Dark Mode' : 'Light Mode';
});

// 2. Contact Form Email Validation
const contactForm = document.querySelector('#contact form');
const emailInput = document.getElementById('email');
const formFeedback = document.getElementById('form-feedback');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const emailValue = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailValue) {
    formFeedback.textContent = 'Error: Email address cannot be empty.';
    formFeedback.className = 'feedback error';
  } else if (!emailPattern.test(emailValue)) {
    formFeedback.textContent = 'Error: Please enter a valid email address.';
    formFeedback.className = 'feedback error';
  } else {
    formFeedback.textContent = 'Message sent successfully!';
    formFeedback.className = 'feedback success';
    contactForm.reset();
  }
});

// 3. Back to Top Button on Scroll
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  backToTopBtn.style.display = window.scrollY > 220 ? 'block' : 'none';
});

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});