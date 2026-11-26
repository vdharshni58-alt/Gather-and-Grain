const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("is-open", !isOpen);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  }
});

const workshopDate = new Date("2026-12-12T10:00:00");
const countdownParts = {
  days: document.querySelector("#days"),
  hours: document.querySelector("#hours"),
  minutes: document.querySelector("#minutes"),
  seconds: document.querySelector("#seconds")
};

function updateCountdown() {
  const remaining = workshopDate.getTime() - Date.now();

  if (remaining <= 0) {
    Object.values(countdownParts).forEach((part) => { part.textContent = "00"; });
    return;
  }

  const seconds = Math.floor(remaining / 1000);
  countdownParts.days.textContent = String(Math.floor(seconds / 86400)).padStart(2, "0");
  countdownParts.hours.textContent = String(Math.floor((seconds % 86400) / 3600)).padStart(2, "0");
  countdownParts.minutes.textContent = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  countdownParts.seconds.textContent = String(seconds % 60).padStart(2, "0");
}

updateCountdown();
window.setInterval(updateCountdown, 1000);

const registrationForm = document.querySelector("#registration-form");
const formMessage = document.querySelector("#form-message");
const fieldIds = ["name", "email", "department", "workshop"];

function showFieldError(field, message) {
  const error = document.querySelector(`#${field.id}-error`);
  field.setAttribute("aria-invalid", String(Boolean(message)));
  error.textContent = message;
}

registrationForm.addEventListener("input", (event) => {
  if (fieldIds.includes(event.target.id)) {
    showFieldError(event.target, "");
    formMessage.textContent = "";
  }
});

registrationForm.addEventListener("change", (event) => {
  if (fieldIds.includes(event.target.id)) {
    showFieldError(event.target, "");
    formMessage.textContent = "";
  }
});

registrationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "";

  const name = registrationForm.elements.name;
  const email = registrationForm.elements.email;
  const department = registrationForm.elements.department;
  const workshop = registrationForm.elements.workshop;
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());

  showFieldError(name, name.value.trim().length < 2 ? "Please enter your name (at least 2 characters)." : "");
  showFieldError(email, !emailIsValid ? "Please enter a valid email address." : "");
  showFieldError(department, !department.value.trim() ? "Please enter your department." : "");
  showFieldError(workshop, !workshop.value ? "Please choose a workshop." : "");

  const firstInvalidField = registrationForm.querySelector('[aria-invalid="true"]');
  if (firstInvalidField) {
    firstInvalidField.focus();
    return;
  }

  const studentName = name.value.trim();
  const selectedWorkshop = workshop.value;
  formMessage.textContent = `Thanks, ${studentName}! Your spot for "${selectedWorkshop}" is saved. We'll email you the details.`;
  registrationForm.reset();
  fieldIds.forEach((id) => showFieldError(document.querySelector(`#${id}`), ""));
});
