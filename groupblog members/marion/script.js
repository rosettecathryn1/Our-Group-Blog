
// Mobile navigation menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navlinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");

  menuBtn.setAttribute("aria-expanded", isOpen);
  menuBtn.setAttribute(
    "aria-label",
    isOpen ? "Close menu" : "Open menu"
  );

  menuBtn.textContent = isOpen ? "✕" : "☰";
});

// Close the mobile menu after selecting a navigation link
document.querySelectorAll("#navlinks a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open menu");
    menuBtn.textContent = "☰";
  });
});

// Display the current year automatically
document.getElementById("year").textContent =
  new Date().getFullYear();

// Contact form demonstration
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  alert(
    "Thanks for your message! This form is currently a front-end demonstration. To receive real messages, it must be connected to an email or form service."
  );

  contactForm.reset();
});
