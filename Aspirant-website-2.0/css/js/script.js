const steps = document.querySelectorAll(".step");
const images = document.querySelectorAll(".image-container img");
const overlayText = document.getElementById("overlayText");

const captions = [
  "Transforming ideas into innovative, functional, and impactful digital solutions with precision and creativity. We bridge imagination and technology to build future-ready solutions.",
  "Crafting visually stunning experiences where every pixel matters. Our attention to detail ensures excellence in design and execution.",
  "A place where ideas take flight. We turn imagination into practical strategies and scalable solutions.",
  "Delivering pixel-perfect solutions that combine creativity, usability, and technical expertise.",
  "Inspiring brands to create, innovate, and repeat success stories with our unique approach."
];

steps.forEach(step => {
  step.addEventListener("click", () => {
    steps.forEach(s => s.classList.remove("active"));
    step.classList.add("active");

    const target = step.getAttribute("data-target");
    images.forEach(img => img.classList.remove("active"));
    images[target].classList.add("active");

    overlayText.classList.add("hide");
    setTimeout(() => {
      overlayText.textContent = captions[target];
      overlayText.classList.remove("hide");
    }, 300);
  });
});

// ============================
// 1. MENU TOGGLE
// ============================
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("menu-toggle");
  const menu = document.querySelector(".menu");

  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      menu.classList.toggle("active");
      toggle.classList.toggle("active");
    });
  }
});

// ============================
// 2. About- TOGGLE
// ============================
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("menu-toggle");
  const menu = document.querySelector(".about-menu");

  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      menu.classList.toggle("active");
      toggle.classList.toggle("active");
    });
  }
});


// ============================
// 2. NUMBER COUNTERS (Stats)
// ============================
function animateCount(el) {
  const target = +el.getAttribute("data-target");
  const duration = 2000; // animation time (ms)
  const frames = Math.max(1, Math.round(duration / 16)); // ~60fps
  const increment = target / frames;
  let current = 0;

  function update() {
    current += increment;
    if (current < target) {
      el.textContent = Math.floor(current) + "+";
      requestAnimationFrame(update);
    } else {
      el.textContent = target + "+";
    }
  }
  update();
}

// Start counters after preloader finishes
function startCounters() {
  const counters = document.querySelectorAll("[data-target]");
  counters.forEach(animateCount);
}

// Trigger when preloader done
if (document.body.dataset.preloaderDone === "1") {
  startCounters();
} else {
  window.addEventListener("preloader:done", startCounters, { once: true });
}

// Also trigger when counters enter viewport
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCount(entry.target);
      observer.unobserve(entry.target); // run once per element
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll(".outlined-text").forEach(counter => observer.observe(counter));


// ============================
// 3. PRELOADER
// ============================
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  const content = document.querySelector(".content");

  if (!preloader || !content) return; // safety check

  // Show preloader, hide content
  preloader.classList.remove("fly-away");
  preloader.style.display = "flex";
  content.style.display = "none";

  // Logo spin (1.8s) → fly away
  setTimeout(() => {
    preloader.classList.add("fly-away");
  }, 1800);

  // Fly away done (1.7s later) → show content
  setTimeout(() => {
    preloader.style.display = "none";
    content.style.display = "block";

    // Notify other scripts
    document.body.dataset.preloaderDone = "1";
    window.dispatchEvent(new Event("preloader:done"));
  }, 3500);
});

// Handle page restore (back/forward navigation)
window.addEventListener("pageshow", (e) => {
  if (e.persisted) {
    window.dispatchEvent(new Event("preloader:done"));
  }
});


// ============================
// 4. TEAM CAROUSEL (Horizontal Scroll)
// ============================
const viewport = document.getElementById('teamViewport');   // scroll container
const container = document.getElementById('teamContainer'); // holds cards
const next = document.getElementById('next');
const prev = document.getElementById('prev');

// Calculate card step (card width + gap)
function getStep() {
  const firstCard = container?.querySelector('.team-card');
  if (!firstCard) return 0;
  const cardWidth = firstCard.getBoundingClientRect().width;
  const styles = getComputedStyle(container);
  const gap = parseFloat(styles.columnGap || styles.gap) || 0;
  return cardWidth + gap;
}

// Check if at end of carousel
function atEnd() {
  return Math.ceil(viewport.scrollLeft + viewport.clientWidth) >= viewport.scrollWidth;
}

// Scroll right
function scrollNext() {
  const STEP = getStep();
  if (atEnd()) {
    viewport.scrollTo({ left: 0, behavior: 'smooth' });
  } else {
    viewport.scrollBy({ left: STEP, behavior: 'smooth' });
  }
}

// Scroll left
function scrollPrev() {
  const STEP = getStep();
  if (viewport.scrollLeft <= 0) {
    viewport.scrollTo({ left: viewport.scrollWidth, behavior: 'smooth' });
  } else {
    viewport.scrollBy({ left: -STEP, behavior: 'smooth' });
  }
}

// Buttons
next?.addEventListener('click', scrollNext);
prev?.addEventListener('click', scrollPrev);

// Auto-scroll (pause on hover)
let timer = setInterval(scrollNext, 3000);
function pause() { clearInterval(timer); }
function resume() { timer = setInterval(scrollNext, 3000); }

viewport?.addEventListener('mouseenter', pause);
viewport?.addEventListener('mouseleave', resume);
next?.addEventListener('mouseenter', pause);
prev?.addEventListener('mouseenter', pause);
next?.addEventListener('mouseleave', resume);
prev?.addEventListener('mouseleave', resume);


// ============================
// 5. ACCORDION (FAQ)
// ============================
const accordions = document.querySelectorAll('.accordion-item');
accordions.forEach(item => {
  const header = item.querySelector('.accordion-header');
  header?.addEventListener('click', () => {
    if (item.classList.contains('active')) {
      item.classList.remove('active'); // close if already open
    } else {
      accordions.forEach(i => i.classList.remove('active')); // close others
      item.classList.add('active'); // open clicked
    }
  });
});


// ============================
// 6. TESTIMONIAL SLIDER
// ============================
const tstCards = document.querySelectorAll(".tst-card");
const tstNextBtn = document.getElementById("tst-next");
const tstPrevBtn = document.getElementById("tst-prev");

let tstCurrent = 0;
let tstAutoSlide;

function tstShowCard(index) {
  tstCards.forEach((card, i) => {
    card.classList.remove("active", "prev");
    if (i === index) {
      card.classList.add("active");
    } else if (i === (index - 1 + tstCards.length) % tstCards.length) {
      card.classList.add("prev");
    }
  });
}

function tstNextSlide() {
  tstCurrent = (tstCurrent + 1) % tstCards.length;
  tstShowCard(tstCurrent);
}

function tstPrevSlide() {
  tstCurrent = (tstCurrent - 1 + tstCards.length) % tstCards.length;
  tstShowCard(tstCurrent);
}

// Button events
tstNextBtn?.addEventListener("click", () => {
  tstNextSlide();
  tstResetAutoSlide();
});

tstPrevBtn?.addEventListener("click", () => {
  tstPrevSlide();
  tstResetAutoSlide();
});

// Auto-slide
function tstStartAutoSlide() {
  tstAutoSlide = setInterval(tstNextSlide, 5000);
}
function tstResetAutoSlide() {
  clearInterval(tstAutoSlide);
  tstStartAutoSlide();
}
tstStartAutoSlide();

  document.addEventListener("DOMContentLoaded", function () {
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {
      const question = item.querySelector(".faq-question");
      question.addEventListener("click", () => {
        // close others
        faqItems.forEach(i => {
          if (i !== item) i.classList.remove("active");
        });
        // toggle clicked
        item.classList.toggle("active");
      });
    });
  });