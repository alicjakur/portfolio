// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener("DOMContentLoaded", () => {
  const animateElements = document.querySelectorAll(
    ".project-card, .skill-category, .about-content, .contact-content"
  );

  animateElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });

  // Special animation for about image
  const aboutImage = document.querySelector(".about-image");
  if (aboutImage) {
    aboutImage.classList.add("animate-on-scroll");

    setTimeout(() => {
      aboutImage.classList.add("scroll-visible");
    }, 1000);

    const aboutImageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("scroll-visible");
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    aboutImageObserver.observe(aboutImage);
  }
});

// Typing animation for hero title
function typeWriter() {
  const heroTitle = document.querySelector(".hero-title");
  if (!heroTitle) return;

  heroTitle.innerHTML = 'Hi, I\'m <span class="highlight"></span>';
  const highlightSpan = heroTitle.querySelector(".highlight");

  let i = 0;
  const targetText = "Alicja Kur";

  function type() {
    if (i < targetText.length) {
      highlightSpan.textContent += targetText.charAt(i);
      i++;
      setTimeout(type, 100);
    }
  }

  setTimeout(type, 500);
}

// Initialize typing animation when page loads
document.addEventListener("DOMContentLoaded", typeWriter);
