// ============================================
// COMPLETE PORTFOLIO JAVASCRIPT
// Modern Interactive Features | Smooth Animations
// ============================================

// DOM Elements
const loader = document.getElementById("loader");
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".nav-link");
const hamburger = document.getElementById("hamburger");
const navMenu = document.querySelector(".nav-menu");
const themeToggle = document.getElementById("themeToggle");
const html = document.documentElement;
const particlesContainer = document.getElementById("particles");
const projectCards = document.querySelectorAll(".project-card");
const filterBtns = document.querySelectorAll(".filter-btn");
const contactForm = document.querySelector(".contact-form");

// Initialize
document.addEventListener("DOMContentLoaded", function () {
  initParticles();
  initScrollAnimations();
  initNavbarScroll();
  initThemeToggle();
  initMobileMenu();
  initProjectFilter();
  initScrollReveal();
  initTypingEffect();
  hideLoader();
});

// Loading Screen
function hideLoader() {
  setTimeout(() => {
    loader.style.opacity = "0";
    loader.style.transform = "scale(0.9)";
    document.body.style.overflow = "auto";
    setTimeout(() => {
      loader.style.display = "none";
    }, 500);
  }, 2500);
}

// Particle Background Animation
function initParticles() {
  const particleCount = 100;
  const particles = [];

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.animationDelay = Math.random() * 10 + "s";
    particle.style.animationDuration = Math.random() * 20 + 10 + "s";
    particlesContainer.appendChild(particle);
    particles.push(particle);
  }

  // Dynamic particle movement
  setInterval(() => {
    particles.forEach((particle) => {
      const rect = particle.getBoundingClientRect();
      if (Math.random() < 0.1) {
        particle.style.transform = `translate(${Math.random() * 50 - 25}px, ${Math.random() * 50 - 25}px)`;
      }
    });
  }, 3000);
}

// Navbar Scroll Effect
function initNavbarScroll() {
  let lastScrollY = window.scrollY;

  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;

    // Navbar background on scroll
    if (currentScrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // Navbar shrink on scroll
    if (currentScrollY > lastScrollY && currentScrollY > 100) {
      navbar.style.transform = "translateY(-100%)";
    } else {
      navbar.style.transform = "translateY(0)";
    }
    lastScrollY = currentScrollY;
  });
}

// Active Nav Link on Scroll
function initScrollAnimations() {
  let currentSection = "home";

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.getAttribute("id");
          updateActiveNav(sectionId);
        }
      });
    },
    { threshold: 0.3, rootMargin: "-100px 0px -50% 0px" },
  );

  // Observe all sections
  document.querySelectorAll("section[id]").forEach((section) => {
    observer.observe(section);
  });
}

function updateActiveNav(sectionId) {
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${sectionId}`) {
      link.classList.add("active");
    }
  });
}

// Smooth Scrolling for Nav Links
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href");
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Mobile Menu Toggle
function initMobileMenu() {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  // Close mobile menu when clicking on a link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });
}

// Theme Toggle (Dark/Light Mode)
function initThemeToggle() {
  const currentTheme = localStorage.getItem("theme") || "light";
  html.setAttribute("data-theme", currentTheme);
  updateThemeIcon(currentTheme);

  themeToggle.addEventListener("click", () => {
    const newTheme =
      html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    updateThemeIcon(newTheme);
  });
}

function updateThemeIcon(theme) {
  const icon = themeToggle.querySelector("i");
  icon.className = theme === "dark" ? "fas fa-sun" : "fas fa-moon";
}

// Project Filter Functionality
function initProjectFilter() {
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Update active filter
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.getAttribute("data-filter");

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");

        if (filterValue === "all" || category === filterValue) {
          card.style.opacity = "1";
          card.style.transform = "translateY(0)";
          card.style.visibility = "visible";
        } else {
          card.style.opacity = "0";
          card.style.transform = "translateY(50px)";
          card.style.visibility = "hidden";
        }
      });
    });
  });
}

// Scroll Reveal Animations
function initScrollReveal() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        entry.target.style.transitionDelay = `${index * 0.1}s`;
      }
    });
  }, observerOptions);

  // Observe all reveal elements
  document.querySelectorAll("[data-reveal]").forEach((el) => {
    observer.observe(el);
  });

  // Project cards stagger animation
  projectCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(card);
  });
}

// Typing Effect
function initTypingEffect() {
  const typingElement = document.querySelector(".typing-text");
  if (!typingElement) return;

  const text = typingElement.textContent;
  typingElement.textContent = "";

  let i = 0;
  const typeWriter = () => {
    if (i < text.length) {
      typingElement.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 50);
    }
  };

  setTimeout(typeWriter, 1000);
}

// Contact Form Handler
function initContactForm() {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Simulate form submission
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;

    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
      // Show success message
      submitBtn.innerHTML = '<i class="fas fa-check"></i> Sent!';
      submitBtn.style.background = "var(--success-gradient)";

      setTimeout(() => {
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        submitBtn.style.background = "";
      }, 2000);
    }, 1500);
  });
}

// Parallax Effect for Hero Image
function initParallax() {
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector(".image-container img");
    if (heroImage) {
      const speed = scrolled * -0.5;
      heroImage.style.transform = `translateY(${speed}px)`;
    }
  });
}

// Counter Animation for Stats
function animateCounters() {
  const counters = document.querySelectorAll(".stat-number");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        counters.forEach((counter) => {
          const target = parseInt(counter.textContent);
          const count = +counter.getAttribute("data-target") || target;
          const increment = target / 100;
          let current = 0;

          const updateCounter = () => {
            if (current < count) {
              current += increment;
              counter.textContent = Math.ceil(current) + "%";
              setTimeout(updateCounter, 20);
            } else {
              counter.textContent = count + "%";
            }
          };
          updateCounter();
        });
        observer.unobserve(entry.target);
      }
    });
  });

  document.querySelector(".hero-stats")?.parentElement &&
    observer.observe(document.querySelector(".hero-stats"));
}

// Mouse Follower (Optional Fancy Effect)
function initMouseFollower() {
  const mouseFollower = document.createElement("div");
  mouseFollower.className = "mouse-follower";
  document.body.appendChild(mouseFollower);

  document.addEventListener("mousemove", (e) => {
    mouseFollower.style.left = e.clientX + "px";
    mouseFollower.style.top = e.clientY + "px";
  });

  // Links hover effect
  document.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("mouseenter", () => {
      mouseFollower.classList.add("expanded");
    });
    el.addEventListener("mouseleave", () => {
      mouseFollower.classList.remove("expanded");
    });
  });
}

// Initialize all features
initContactForm();
initParallax();
animateCounters();
// initMouseFollower(); // Uncomment for mouse follower effect

// Window Resize Handler
window.addEventListener("resize", () => {
  // Recalculate particle positions on resize
  if (particlesContainer) {
    Array.from(particlesContainer.children).forEach((particle, index) => {
      particle.style.left = Math.random() * 100 + "%";
      particle.style.top = Math.random() * 100 + "%";
    });
  }
});

// Preloader Images
function preloadImages() {
  const images = document.querySelectorAll("img");
  images.forEach((img) => {
    const src = img.getAttribute("src");
    if (src) {
      const preloadImg = new Image();
      preloadImg.src = src;
    }
  });
}

preloadImages();

// Performance Optimization - Throttle scroll events
function throttle(func, limit) {
  let inThrottle;
  return function () {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// Apply throttle to scroll events
window.addEventListener(
  "scroll",
  throttle(() => {
    // Scroll-based animations can go here
  }, 16),
);

// Service Worker for PWA (Optional)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then((reg) => console.log("SW registered"))
      .catch((err) => console.log("SW registration failed"));
  });
}

// BINARY RAIN (Live Matrix)
function initBinaryRain() {
  const canvas = document.createElement("canvas");
  canvas.id = "binary-rain";
  canvas.style.cssText =
    "position:fixed;top:0;left:0;width:100%;height:100vh;z-index:-2;opacity:.18";
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const W = (canvas.width = innerWidth);
  const H = (canvas.height = innerHeight);

  const drops = Array(Math.floor(W / 12)).fill(1);
  const chars = "01";

  function rain() {
    ctx.fillStyle = "rgba(0,0,0,.04)";
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = `hsl(${Date.now() * 0.001},100%,50%)`;
    ctx.font = "12px monospace";

    drops.forEach((y, i) => {
      const text = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(text, i * 12, y * 12);

      if (y * 12 > H && Math.random() > 0.97) drops[i] = 0;
      drops[i]++;
    });
  }

  setInterval(rain, 50);
}
initBinaryRain();
