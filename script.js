/* ═══════════════════════════════════════════
   NOURISHPLAN — JavaScript
   Anti-Gravity Effects, Scroll Animations,
   Form Validation, and Interactivity
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─────────────────────────────────────────
     1. NAVBAR — Scroll effect & mobile toggle
     ───────────────────────────────────────── */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const allNavLinks = document.querySelectorAll('.nav-link');

  // Add background on scroll
  const handleNavScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  };
  window.addEventListener('scroll', handleNavScroll, { passive: true });

  // Mobile menu toggle
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close mobile menu on link click
  allNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // Active nav link tracking on scroll
  const sections = document.querySelectorAll('section[id]');
  const highlightNav = () => {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (link) {
        if (scrollY >= top && scrollY < top + height) {
          allNavLinks.forEach(l => l.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  };
  window.addEventListener('scroll', highlightNav, { passive: true });


  /* ─────────────────────────────────────────
     2. FADE-IN ON SCROLL — Intersection Observer
     ───────────────────────────────────────── */
  const fadeElements = document.querySelectorAll('.fade-in');

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, parseInt(delay));
        fadeObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  fadeElements.forEach(el => fadeObserver.observe(el));


  /* ─────────────────────────────────────────
     3. ANIMATED COUNTERS — Hero stats
     ───────────────────────────────────────── */
  const counters = document.querySelectorAll('.stat-number');
  let countersStarted = false;

  const animateCounters = () => {
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-count'));
      const duration = 2000; // 2 seconds
      const startTime = performance.now();

      const easeOutQuart = t => 1 - Math.pow(1 - t, 4);

      const updateCounter = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeOutQuart(progress);
        counter.textContent = Math.floor(eased * target).toLocaleString();
        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target.toLocaleString();
        }
      };

      requestAnimationFrame(updateCounter);
    });
  };

  // Observe hero stats container
  const statsSection = document.querySelector('.hero-stats');
  if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !countersStarted) {
        countersStarted = true;
        animateCounters();
        statsObserver.unobserve(entries[0].target);
      }
    }, { threshold: 0.5 });
    statsObserver.observe(statsSection);
  }


  /* ─────────────────────────────────────────
     4. ANTI-GRAVITY FLOATING FOOD ICONS
     — Random positions, gentle floating motion
     ───────────────────────────────────────── */
  const floatIcons = document.querySelectorAll('.float-icon');

  // Randomly position icons across the viewport
  floatIcons.forEach((icon, index) => {
    const x = Math.random() * 90 + 5;          // 5% – 95% horizontal
    const y = Math.random() * 90 + 5;          // 5% – 95% vertical
    const size = 1.2 + Math.random() * 1.8;     // 1.2rem – 3rem
    const delay = Math.random() * 6;            // 0s – 6s animation delay
    const duration = 6 + Math.random() * 8;     // 6s – 14s animation duration

    icon.style.left = `${x}%`;
    icon.style.top = `${y}%`;
    icon.style.fontSize = `${size}rem`;
    icon.style.animationDelay = `${delay}s`;
    icon.style.animationDuration = `${duration}s`;
  });

  // Parallax-like effect on mouse move
  let mouseX = 0;
  let mouseY = 0;
  let currentX = 0;
  let currentY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;   // -1 to 1
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;  // -1 to 1
  });

  // Smooth follow with lerp
  const animateFloats = () => {
    currentX += (mouseX - currentX) * 0.02;
    currentY += (mouseY - currentY) * 0.02;

    floatIcons.forEach(icon => {
      const speed = parseFloat(icon.dataset.speed) || 1;
      const offsetX = currentX * 30 * speed;
      const offsetY = currentY * 30 * speed;
      icon.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
    });

    requestAnimationFrame(animateFloats);
  };
  animateFloats();


  /* ─────────────────────────────────────────
     5. ADDITIONAL ANTI-GRAVITY EFFECT
     — Elements float gently when scrolled into view
     ───────────────────────────────────────── */
  const antigravityElements = document.querySelectorAll(
    '.about-card, .service-card, .location-card, .testimonial-card, .plan-card'
  );

  let scrollTicking = false;

  const applyAntiGravity = () => {
    const scrollY = window.scrollY;
    antigravityElements.forEach((el, i) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        // Subtle vertical float based on scroll
        const speed = 0.03 + (i % 3) * 0.015;
        const yOffset = Math.sin(scrollY * speed + i) * 5;
        el.style.setProperty('--float-y', `${yOffset}px`);
        el.style.transform = `translateY(${yOffset}px)`;
      }
    });
    scrollTicking = false;
  };

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      requestAnimationFrame(applyAntiGravity);
      scrollTicking = true;
    }
  }, { passive: true });


  /* ─────────────────────────────────────────
     6. CONTACT FORM VALIDATION
     ───────────────────────────────────────── */
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const successMsg = document.getElementById('successMessage');
  const sendAnother = document.getElementById('sendAnother');

  // Validation helpers
  const validators = {
    firstName: (val) => {
      if (!val.trim()) return 'Please share your first name with us.';
      if (val.trim().length < 2) return 'Name should be at least 2 characters.';
      return '';
    },
    lastName: (val) => {
      if (!val.trim()) return 'Please share your last name with us.';
      if (val.trim().length < 2) return 'Name should be at least 2 characters.';
      return '';
    },
    email: (val) => {
      if (!val.trim()) return 'We need your email to get back to you.';
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(val)) return 'Please enter a valid email address.';
      return '';
    },
    phone: (val) => {
      if (val.trim()) {
        const phoneRegex = /^[\d\s\-\(\)\+]{7,20}$/;
        if (!phoneRegex.test(val)) return 'Please enter a valid phone number.';
      }
      return '';
    },
    message: (val) => {
      if (!val.trim()) return 'Please tell us how we can help you.';
      if (val.trim().length < 10) return 'Could you share a bit more detail? (At least 10 characters)';
      return '';
    }
  };

  // Show error with smooth animation
  const showFieldError = (fieldName, message) => {
    const field = document.getElementById(fieldName);
    const errorEl = document.getElementById(fieldName + 'Error');
    if (field && errorEl) {
      if (message) {
        field.classList.add('invalid');
        field.classList.remove('valid');
        errorEl.textContent = message;
      } else {
        field.classList.remove('invalid');
        if (field.value.trim()) field.classList.add('valid');
        errorEl.textContent = '';
      }
    }
  };

  // Real-time validation on blur
  Object.keys(validators).forEach(fieldName => {
    const field = document.getElementById(fieldName);
    if (field) {
      field.addEventListener('blur', () => {
        const error = validators[fieldName](field.value);
        showFieldError(fieldName, error);
      });

      // Clear error on input
      field.addEventListener('input', () => {
        const errorEl = document.getElementById(fieldName + 'Error');
        if (errorEl && errorEl.textContent) {
          const error = validators[fieldName](field.value);
          showFieldError(fieldName, error);
        }
      });
    }
  });

  // Form submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validate all fields
    let hasErrors = false;
    Object.keys(validators).forEach(fieldName => {
      const field = document.getElementById(fieldName);
      if (field) {
        const error = validators[fieldName](field.value);
        showFieldError(fieldName, error);
        if (error) hasErrors = true;
      }
    });

    if (hasErrors) {
      // Scroll to first error
      const firstError = form.querySelector('.invalid');
      if (firstError) {
        firstError.focus();
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    // Simulate submission with loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    setTimeout(() => {
      // Hide form, show success message
      form.style.display = 'none';
      successMsg.classList.add('show');
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;

      // Scroll success message into view
      successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 1500);
  });

  // Send another message
  sendAnother.addEventListener('click', () => {
    successMsg.classList.remove('show');
    form.style.display = '';
    form.reset();
    // Clear all validation states
    form.querySelectorAll('.invalid, .valid').forEach(el => {
      el.classList.remove('invalid', 'valid');
    });
    form.querySelectorAll('.error-message').forEach(el => {
      el.textContent = '';
    });
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });


  /* ─────────────────────────────────────────
     7. SMOOTH SCROLL for anchor links
     ───────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });


  /* ─────────────────────────────────────────
     8. GENTLE HOVER TILT for cards
     ───────────────────────────────────────── */
  const tiltCards = document.querySelectorAll(
    '.service-card, .plan-card, .location-card'
  );

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -3;
      const rotateY = ((x - centerX) / centerX) * 3;

      card.style.transform =
        `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s ease';
      setTimeout(() => { card.style.transition = ''; }, 500);
    });
  });


  /* ─────────────────────────────────────────
     9. PARTICLE GENERATOR — Floating dots
     ───────────────────────────────────────── */
  const createParticles = () => {
    const particleContainer = document.createElement('div');
    particleContainer.className = 'particle-container';
    particleContainer.setAttribute('aria-hidden', 'true');
    Object.assign(particleContainer.style, {
      position: 'fixed',
      top: '0',
      left: '0',
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      zIndex: '0',
      overflow: 'hidden'
    });
    document.body.prepend(particleContainer);

    // Create soft pink particles
    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      const size = 3 + Math.random() * 6;
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const duration = 15 + Math.random() * 20;
      const delay = Math.random() * 10;

      Object.assign(particle.style, {
        position: 'absolute',
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '50%',
        background: `rgba(236, 111, 160, ${0.06 + Math.random() * 0.08})`,
        left: `${x}%`,
        top: `${y}%`,
        animation: `particleFloat ${duration}s ${delay}s ease-in-out infinite`
      });
      particleContainer.appendChild(particle);
    }

    // Inject particle animation
    if (!document.getElementById('particleStyles')) {
      const style = document.createElement('style');
      style.id = 'particleStyles';
      style.textContent = `
        @keyframes particleFloat {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.5; }
          25%      { transform: translate(30px, -50px) scale(1.2); opacity: 0.8; }
          50%      { transform: translate(-20px, -80px) scale(0.8); opacity: 0.6; }
          75%      { transform: translate(40px, -40px) scale(1.1); opacity: 0.7; }
        }
      `;
      document.head.appendChild(style);
    }
  };
  createParticles();

});
