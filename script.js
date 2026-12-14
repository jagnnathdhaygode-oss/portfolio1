// Mobile navigation, demo contact form, and current footer year.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

// Close the mobile menu after a navigation link is selected.
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

// DEMO ONLY: This form validates and previews a message in the browser.
// It does not send email or save data. Connect a secure backend before publishing
// a real contact form; never put private API keys in frontend JavaScript.
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!contactForm.reportValidity()) return;

  const formData = new FormData(contactForm);
  const visitorName = formData.get("name").trim();
  const message = formData.get("message").trim();

  formFeedback.textContent =
    `Thanks, ${visitorName}. Your message is ready for preview, but has not been sent or saved: "${message}"`;

  contactForm.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
