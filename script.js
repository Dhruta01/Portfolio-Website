/* ============================================================
   SCRIPT.JS — Portfolio Interactivity & Animations
   Author: Dhruta Santosh Nalawade
   ============================================================ */

'use strict';

/* ============================================================
   PROJECTS DATA (For Details Modals)
   ============================================================ */
const PROJECTS_DATA = {
  1: {
    title: "AI Mock Interview Platform",
    status: "Academic Project",
    tech: ["React", "Next.js", "Firebase", "OpenAI API", "Tailwind CSS"],
    desc: "Developed an AI-powered mock interview platform that simulates real technical and behavioral interviews. It features secure Firebase email/password authentication, dynamic interview question generation based on user-selected domains and experience levels, interactive voice or text response capture, and automated performance reviews with actionable feedback using GPT-based prompt engineering."
  },
  2: {
    title: "Ads Generator",
    status: "Academic Project",
    tech: ["React", "TypeScript", "Vite", "Firebase", "Canvas API", "CSS Grid"],
    desc: "Built a collaborative web application that helps marketing teams easily generate, preview, and organize visual advertisement banners and video ads in real-time. Features include Firebase multi-user authentication, an administrative dashboard showcasing user templates, and a dynamic HTML5 Canvas customization editor supporting color gradients, image resizing, and text overlays."
  },
  3: {
    title: "AWS EC2 Linux Web Server Deployment",
    status: "Cloud Project",
    tech: ["AWS EC2", "Ubuntu", "Nginx", "SSH", "Bash Scripting", "UFW Firewall"],
    desc: "Manually provisioned and configured a production-ready, highly secure web server using Amazon Web Services. Key achievements include selecting an Ubuntu Server AMI, configuring security groups and network access lists, setting up passwordless SSH public key authentication, installing and configuring an Nginx web server, hosting a custom static application, securing the firewall (UFW), and managing Linux user permissions."
  },
  4: {
    title: "Serverless Contact Form using AWS",
    status: "Cloud Project",
    tech: ["AWS Lambda", "Amazon S3", "API Gateway", "Amazon SNS", "CORS API"],
    desc: "Architected a completely serverless contact form backend using AWS services to eliminate infrastructure management costs. It features static contact page hosting on Amazon S3, an API Gateway REST endpoint to receive form submissions, an AWS Lambda node execution environment to validate inputs and parse JSON objects, and Amazon Simple Notification Service (SNS) to trigger instant email notifications to the site owner."
  },
  6: {
    title: "Rock Paper Scissors Game",
    status: "Personal JavaScript Project",
    tech: ["HTML5", "CSS3", "Vanilla JavaScript", "DOM manipulation", "Flexbox"],
    desc: "Designed and developed an interactive, highly responsive Rock Paper Scissors game featuring smooth feedback, scoreboard state maintenance, and visual transition cues. The game implements modular JS state logic to calculate random computer selections, compare results, trigger corresponding visual animations, and display real-time wins, losses, and ties."
  },
  7: {
    title: "Tic Tac Toe Game",
    status: "Personal JavaScript Project",
    tech: ["HTML5", "CSS3", "JavaScript ES6", "CSS Grid", "Minimax Algorithm (Optional)"],
    desc: "Created a modern Tic Tac Toe web application utilizing CSS Grid for clean layout layout, and JavaScript logic to track turns, check winning board conditions via 2D arrays, identify game draws, and allow board resets. The user interface has clean glassmorphic buttons with animations triggered on turn selection."
  }
};

/* ============================================================
   PAGE LOADER
   Fades out the loading overlay once DOM + assets are ready.
   ============================================================ */
(function initLoader() {
  const loader = document.getElementById('page-loader');
  if (!loader) return;

  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      loader.addEventListener('transitionend', () => loader.remove(), { once: true });
    }, 1600);
  });
})();

/* ============================================================
   THEME TOGGLE  (dark ↔ light)
   ============================================================ */
(function initTheme() {
  const btn  = document.getElementById('theme-toggle');
  const root = document.documentElement;
  const ICON_DARK  = '🌙';
  const ICON_LIGHT = '☀️';

  const stored = localStorage.getItem('portfolio-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = stored || (prefersDark ? 'dark' : 'light');
  applyTheme(theme);

  btn?.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') || 'dark';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    localStorage.setItem('portfolio-theme', t);
    if (btn) btn.textContent = t === 'dark' ? ICON_DARK : ICON_LIGHT;
  }
})();

/* ============================================================
   SCROLL BAR & ACTIVE LINK HIGHLIGHTS
   ============================================================ */
(function initScrollEffects() {
  const navbar  = document.getElementById('navbar');
  const progress = document.getElementById('scroll-progress');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');
  const scrollTopBtn = document.getElementById('scroll-top');

  window.addEventListener('scroll', () => {
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolledPercent = (winScroll / height) * 100;

    // 1. Scroll progress bar
    if (progress) progress.style.width = scrolledPercent + '%';

    // 2. Shrink navbar
    if (winScroll > 60) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    // 3. Highlight active nav link
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (winScroll >= top) current = sec.getAttribute('id');
    });

    navLinks.forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('href') === `#${current}`) a.classList.add('active');
    });

    // 4. Scroll-to-top button
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle('visible', winScroll > 400);
    }
  }, { passive: true });
})();

/* ============================================================
   HAMBURGER / MOBILE MENU
   ============================================================ */
(function initMobileMenu() {
  const hamburger  = document.getElementById('hamburger');
  const mobileNav  = document.getElementById('mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-nav a');

  hamburger?.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    mobileNav?.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    hamburger.setAttribute('aria-expanded', String(open));
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger?.classList.remove('open');
      mobileNav?.classList.remove('open');
      document.body.style.overflow = '';
      hamburger?.setAttribute('aria-expanded', 'false');
    });
  });
})();

/* ============================================================
   SMOOTH SCROLL for anchor links
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ============================================================
   SCROLL-TO-TOP BUTTON
   ============================================================ */
document.getElementById('scroll-top')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ============================================================
   TYPING ANIMATION
   ============================================================ */
(function initTypingAnimation() {
  const el = document.getElementById('typing-text');
  if (!el) return;

  const phrases = [
    'Full Stack Developer',
    'Frontend Developer',
    'JavaScript Developer',
    'Cloud Computing Learner',
    'DevOps Enthusiast'
  ];

  let phraseIdx = 0;
  let charIdx   = 0;
  let deleting  = false;
  const TYPE_SPEED   = 70;
  const DELETE_SPEED = 30;
  const PAUSE_END    = 1500;
  const PAUSE_START  = 300;

  function tick() {
    const phrase = phrases[phraseIdx];

    if (!deleting) {
      el.textContent = phrase.slice(0, ++charIdx);
      if (charIdx === phrase.length) {
        deleting = true;
        return setTimeout(tick, PAUSE_END);
      }
    } else {
      el.textContent = phrase.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting  = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        return setTimeout(tick, PAUSE_START);
      }
    }

    setTimeout(tick, deleting ? DELETE_SPEED : TYPE_SPEED);
  }

  setTimeout(tick, 1000);
})();

/* ============================================================
   ANIMATED COUNTERS
   ============================================================ */
(function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);

      const el     = entry.target;
      const target = parseFloat(el.getAttribute('data-count'));
      const suffix = el.getAttribute('data-suffix') || '';
      const isFloat = el.getAttribute('data-float') === 'true';
      const duration = 2000; // ms
      const frameRate = 1000 / 60; // 60 FPS
      const totalFrames = Math.round(duration / frameRate);
      let frame = 0;

      const timer = setInterval(() => {
        frame++;
        const progress = frame / totalFrames;
        let currentValue = progress * target;

        if (frame >= totalFrames) {
          currentValue = target;
          clearInterval(timer);
        }

        if (isFloat) {
          el.textContent = currentValue.toFixed(2) + suffix;
        } else {
          el.textContent = Math.floor(currentValue) + suffix;
        }
      }, frameRate);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
})();

/* ============================================================
   SCROLL REVEAL ANIMATIONS
   ============================================================ */
(function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px',
  });

  elements.forEach(el => observer.observe(el));
})();

/* ============================================================
   SKILL BARS ANIMATION
   ============================================================ */
(function initSkillBars() {
  const bars = document.querySelectorAll('.skill-level-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        bar.style.width = bar.getAttribute('data-width') || '80%';
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.2 });

  bars.forEach(bar => observer.observe(bar));
})();

/* ============================================================
   PROJECT DETAILS MODALS
   ============================================================ */
(function initProjectModals() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.querySelector('.modal-close');
  const overlay = document.querySelector('.modal-overlay');
  
  if (!modal || !closeBtn || !overlay) return;

  const titleElm  = modal.querySelector('.modal-title');
  const statusElm = modal.querySelector('#modal-status');
  const descElm   = modal.querySelector('.modal-desc');
  const tagsElm   = modal.querySelector('.modal-taglist');

  // Add click listener on details button
  document.querySelectorAll('.btn-details').forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      const id = button.getAttribute('data-project-id');
      const data = PROJECTS_DATA[id];

      if (data) {
        titleElm.textContent = data.title;
        statusElm.textContent = data.status;
        descElm.textContent = data.desc;

        // Clear and rebuild tags
        tagsElm.innerHTML = '';
        data.tech.forEach(t => {
          const span = document.createElement('span');
          span.className = 'project-badge';
          span.textContent = t;
          tagsElm.appendChild(span);
        });

        // Open modal
        modal.classList.add('open');
        document.body.classList.add('modal-open');
      }
    });
  });

  // Close helper
  function closeModal() {
    modal.classList.remove('open');
    document.body.classList.remove('modal-open');
  }

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', closeModal);
  
  // Close on Escape key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
})();

/* ============================================================
   CONTACT FORM (frontend-only validation)
   ============================================================ */
(function initContactForm() {
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name    = form.querySelector('#cf-name').value.trim();
    const email   = form.querySelector('#cf-email').value.trim();
    const subject = form.querySelector('#cf-subject').value.trim();
    const message = form.querySelector('#cf-message').value.trim();
    const submitBtn = form.querySelector('#contact-submit');

    if (!name || !email || !subject || !message) {
      alert('Please fill in all fields before sending.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;

    setTimeout(() => {
      form.reset();
      submitBtn.textContent = 'Send Message 🚀';
      submitBtn.disabled = false;
      if (success) {
        success.classList.add('show');
        setTimeout(() => success.classList.remove('show'), 5000);
      }
    }, 1500);
  });
})();

/* ============================================================
   TILT EFFECT ON CARDS
   ============================================================ */
(function initTilt() {
  const cards = document.querySelectorAll('.project-card, .skill-card, .cert-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect   = card.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) / (rect.width  / 2);
      const dy     = (e.clientY - cy) / (rect.height / 2);
      const rotateX = (-dy * 7).toFixed(2);
      const rotateY = ( dx * 7).toFixed(2);

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

/* ============================================================
   HERO PARTICLES FIELD (Canvas-based background)
   ============================================================ */
(function initParticles() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let W, H, particles;

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function createParticles(n) {
    return Array.from({ length: n }, () => ({
      x:  Math.random() * W,
      y:  Math.random() * H,
      r:  Math.random() * 1.5 + 0.6,
      dx: (Math.random() - 0.5) * 0.25,
      dy: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.4 + 0.15,
    }));
  }

  function drawLine(a, b) {
    const dist = Math.hypot(a.x - b.x, a.y - b.y);
    if (dist > 110) return;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.strokeStyle = `rgba(139,92,246,${(1 - dist / 110) * 0.14})`;
    ctx.lineWidth   = 0.5;
    ctx.stroke();
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);

    particles.forEach((p, i) => {
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > W) p.dx *= -1;
      if (p.y < 0 || p.y > H) p.dy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(139,92,246,${p.alpha})`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        drawLine(p, particles[j]);
      }
    });

    requestAnimationFrame(animate);
  }

  resize();
  particles = createParticles(50);
  animate();

  window.addEventListener('resize', () => {
    resize();
    particles = createParticles(50);
  }, { passive: true });
})();
