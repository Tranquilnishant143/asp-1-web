document.addEventListener("DOMContentLoaded", () => {
  // MENU TOGGLE — guard if element not present
  const toggle = document.getElementById("menu-toggle");
  const menu = document.querySelector(".menu");
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      menu.classList.toggle("active");
      toggle.classList.toggle("active");
    });
  }

  // COUNTERS
  function animateCount(el) {
    const target = +el.getAttribute("data-target");
    const duration = 2000;
    const frames = Math.max(1, Math.round(duration / 16));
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

  const counters = document.querySelectorAll("[data-target]");
  function startCounters() {
    counters.forEach(animateCount);
  }

  // Start counters AFTER preloader finishes (or immediately if already done)
  if (document.body.dataset.preloaderDone === "1") {
    startCounters();
  } else {
    window.addEventListener("preloader:done", startCounters, { once: true });
  }
});

    // Trigger animation when cards enter viewport
    const counters = document.querySelectorAll(".outlined-text");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target); // run only once
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));

     const viewport = document.getElementById('teamViewport');   // <-- scroll THIS
    const container = document.getElementById('teamContainer'); // track (no scroll)
    const next = document.getElementById('next');
    const prev = document.getElementById('prev');

    // Compute dynamic step = card width + gap
    function getStep() {
      const firstCard = container.querySelector('.team-card');
      if (!firstCard) return 0;
      const cardWidth = firstCard.getBoundingClientRect().width;
      const styles = getComputedStyle(container);
      const gap = parseFloat(styles.columnGap || styles.gap) || 0;
      return cardWidth + gap;
    }

    function atEnd() {
      return Math.ceil(viewport.scrollLeft + viewport.clientWidth) >= viewport.scrollWidth;
    }

    function scrollNext() {
      const STEP = getStep();
      if (atEnd()) {
        viewport.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        viewport.scrollBy({ left: STEP, behavior: 'smooth' });
      }
    }

    function scrollPrev() {
      const STEP = getStep();
      if (viewport.scrollLeft <= 0) {
        viewport.scrollTo({ left: viewport.scrollWidth, behavior: 'smooth' });
      } else {
        viewport.scrollBy({ left: -STEP, behavior: 'smooth' });
      }
    }

    next.addEventListener('click', scrollNext);
    prev.addEventListener('click', scrollPrev);

    // Auto scroll (pause on hover)
    let timer = setInterval(scrollNext, 3000);
    function pause() { clearInterval(timer); }
    function resume() { timer = setInterval(scrollNext, 3000); }

    viewport.addEventListener('mouseenter', pause);
    viewport.addEventListener('mouseleave', resume);
    next.addEventListener('mouseenter', pause);
    prev.addEventListener('mouseenter', pause);
    next.addEventListener('mouseleave', resume);
    prev.addEventListener('mouseleave', resume);
     const accordions = document.querySelectorAll('.accordion-item');
    accordions.forEach(item => {
    const header = item.querySelector('.accordion-header');
    header.addEventListener('click', () => {
      // if already open, close it
      if (item.classList.contains('active')) {
        item.classList.remove('active');
      } else {
        // close all others first
        accordions.forEach(i => i.classList.remove('active'));
        // then open the clicked one
        item.classList.add('active');
      }
    });
  });

  window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  const content = document.querySelector(".content");

  // safety
  if (!preloader || !content) return;

  // show preloader, hide content
  preloader.classList.remove("fly-away");
  preloader.style.display = "flex";
  content.style.display = "none";

  // after logo spin (2s) → fly away
  setTimeout(() => {
    preloader.classList.add("fly-away");
  }, 2000);

  // after fly-away (1.5s) → reveal content and notify others
  setTimeout(() => {
    preloader.style.display = "none";
    content.style.display = "block";

    // mark + notify
    document.body.dataset.preloaderDone = "1";
    window.dispatchEvent(new Event("preloader:done"));
  }, 3500);
});

// handle back/forward cache restores too
window.addEventListener("pageshow", (e) => {
  if (e.persisted) {
    // re-run the same sequence if needed…
    window.dispatchEvent(new Event("preloader:done"));
  }
});
document.addEventListener("DOMContentLoaded", () => {
  // MENU TOGGLE — guard if element not present
  const toggle = document.getElementById("menu-toggle");
  const menu = document.querySelector(".menu");
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      menu.classList.toggle("active");
      toggle.classList.toggle("active");
    });
  }

  // COUNTERS
  function animateCount(el) {
    const target = +el.getAttribute("data-target");
    const duration = 2000;
    const frames = Math.max(1, Math.round(duration / 16));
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

  const counters = document.querySelectorAll("[data-target]");
  function startCounters() {
    counters.forEach(animateCount);
  }

  // Start counters AFTER preloader finishes (or immediately if already done)
  if (document.body.dataset.preloaderDone === "1") {
    startCounters();
  } else {
    window.addEventListener("preloader:done", startCounters, { once: true });
  }
});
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

    tstNextBtn.addEventListener("click", () => {
      tstNextSlide();
      tstResetAutoSlide();
    });

    tstPrevBtn.addEventListener("click", () => {
      tstPrevSlide();
      tstResetAutoSlide();
    });

    function tstStartAutoSlide() {
      tstAutoSlide = setInterval(tstNextSlide, 5000);
    }

    function tstResetAutoSlide() {
      clearInterval(tstAutoSlide);
      tstStartAutoSlide();
    }

    // Start auto sliding
    tstStartAutoSlide();

    