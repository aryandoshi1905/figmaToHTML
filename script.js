// AOS Init
AOS.init({
  once: true,
  duration: 1000,
  easing: "ease-out-cubic",
  offset: 100,
  delay: 100,
});

// Mobile Menu
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");
const body = document.body;

hamburger.addEventListener("click", () => {
  const isActive = mobileMenu.classList.toggle("active");
  hamburger.classList.toggle("active");
  hamburger.setAttribute("aria-expanded", isActive);
  body.style.overflow = isActive ? "hidden" : "";
});

// Close menu on link click or outside
mobileMenu.addEventListener("click", (e) => {
  if (e.target === mobileMenu || e.target.tagName === "A") {
    mobileMenu.classList.remove("active");
    hamburger.classList.remove("active");
    body.style.overflow = "";
  }
});

// Header Scroll
window.addEventListener("scroll", () => {
  document
    .getElementById("header")
    .classList.toggle("scrolled", window.scrollY > 100);
});

// Form Submit
document.getElementById("costingForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert(
    "Thank You! Your request has been submitted successfully. Our design expert will call you shortly."
  );
  this.reset();
});

// FAQ Accordion
document.querySelectorAll(".faq-question").forEach((item) => {
  item.addEventListener("click", () => {
    const parent = item.parentElement;
    const isActive = parent.classList.contains("active");

    document
      .querySelectorAll(".faq-item")
      .forEach((el) => el.classList.remove("active"));
    if (!isActive) parent.classList.add("active");
  });
});
