document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Wait for fonts to load before triggering entrance animations to prevent layout shifts
  document.fonts.ready.then(() => {
    if (!prefersReducedMotion) {
      initEntranceAnimation();
    } else {
      initReducedMotion();
    }
  });

  if (!prefersReducedMotion) {
    initScrollAnimations();
    initMagneticButtons();
    initParallaxWatermark();
  }

  initActiveNav();
  initProjectModal();
  initMobileNav();
});

function initEntranceAnimation() {
  const kicker = document.querySelector('.kicker');
  const lineInners = document.querySelectorAll('.line-inner');
  const subhead = document.querySelector('.hero-subhead');
  const ctas = document.querySelector('.hero-ctas');

  setTimeout(() => {
    if (kicker) {
      kicker.style.transition = 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1)';
      kicker.style.opacity = '1';
    }

    lineInners.forEach((line, index) => {
      setTimeout(() => {
        line.classList.add('revealed');
      }, index * 120); 
    });

    if (subhead) subhead.classList.add('revealed');
    if (ctas) ctas.classList.add('revealed');
  }, 50);
}

function initReducedMotion() {
  const proofNumbers = document.querySelectorAll('.count-up');
  proofNumbers.forEach(num => {
    const endVal = num.dataset.target;
    const suffix = num.dataset.suffix || '';
    num.innerHTML = endVal + suffix;
  });
}

function initScrollAnimations() {
  const proofNumbers = document.querySelectorAll('.count-up');
  let hasCounted = false;

  const animateValue = (obj, start, end, duration) => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const currentVal = (easeProgress * (end - start) + start).toFixed(obj.dataset.decimals || 0);
      
      obj.innerHTML = currentVal + (obj.dataset.suffix || '');
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasCounted) {
        hasCounted = true;
        proofNumbers.forEach(num => {
          const endVal = parseFloat(num.dataset.target);
          animateValue(num, 0, endVal, 2500); 
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.3 });

  const proofStrip = document.querySelector('.proof-strip');
  if (proofStrip) {
    observer.observe(proofStrip);
  }
}

function initMagneticButtons() {
  const magnets = document.querySelectorAll('.btn');
  
  magnets.forEach(magnet => {
    magnet.addEventListener('mousemove', (e) => {
      const rect = magnet.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      // Pull element towards cursor
      magnet.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });
    
    magnet.addEventListener('mouseleave', () => {
      magnet.style.transform = 'translate(0px, 0px)';
    });
  });
}

function initParallaxWatermark() {
  const watermark = document.querySelector('.watermark');
  if (!watermark) return;
  
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    // Move slightly upwards based on scroll position
    watermark.style.transform = `translate(-50%, calc(-50% - ${scrollY * 0.15}px))`;
  }, { passive: true });
}

function initActiveNav() {
  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
  if (!navLinks.length) return;

  const sections = navLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  if (!sections.length) return;

  const setActive = (id) => {
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
  };

  let clickTargetId = null;
  let scrollEndTimer = null;

  const updateActiveOnScroll = () => {
    if (clickTargetId) {
      clearTimeout(scrollEndTimer);
      scrollEndTimer = setTimeout(() => {
        clickTargetId = null;
      }, 120);
      return;
    }

    const ordered = sections
      .map(section => ({
        id: section.id,
        top: section.getBoundingClientRect().top + window.scrollY
      }))
      .sort((a, b) => a.top - b.top);

    const atBottom =
      window.innerHeight + Math.ceil(window.scrollY) >=
      document.documentElement.scrollHeight - 4;
    if (atBottom) {
      setActive(ordered[ordered.length - 1].id);
      return;
    }

    const navHeight = document.querySelector('.site-nav')?.offsetHeight || 0;
    const scrollPos = window.scrollY + navHeight + 120;

    let currentId = ordered[0].id;
    for (const section of ordered) {
      if (section.top <= scrollPos) {
        currentId = section.id;
      }
    }
    setActive(currentId);
  };

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      const targetId = link.getAttribute('href').slice(1);
      clickTargetId = targetId;
      setActive(targetId);
      clearTimeout(scrollEndTimer);
      scrollEndTimer = setTimeout(() => {
        clickTargetId = null;
      }, 800);
    });
  });

  window.addEventListener('scroll', updateActiveOnScroll, { passive: true });
  window.addEventListener('resize', updateActiveOnScroll, { passive: true });
  window.addEventListener('hashchange', () => {
    const hashId = window.location.hash.slice(1);
    if (sections.some(section => section.id === hashId)) {
      setActive(hashId);
    } else {
      updateActiveOnScroll();
    }
  });

  const initialHash = window.location.hash.slice(1);
  if (sections.some(section => section.id === initialHash)) {
    setActive(initialHash);
  } else {
    updateActiveOnScroll();
  }
}

function initProjectModal() {
  const modal = document.getElementById('project-modal');
  if (!modal) return;

  const titleEl = document.getElementById('modal-title');
  const tagsEl = document.getElementById('modal-tags');
  const descEl = document.getElementById('modal-desc');
  const highlightsEl = document.getElementById('modal-highlights');
  const githubLinkEl = document.getElementById('modal-github-link');
  const closeBtn = modal.querySelector('.modal-close');
  const triggers = document.querySelectorAll('.project-link[data-project]');
  const closeControls = modal.querySelectorAll('[data-close-modal]');

  const projectDetails = {
    'plant-disease': {
      title: 'AI Plant Disease Detection',
      tags: ['TensorFlow', 'FastAPI', 'OpenCV'],
      desc: 'Production-ready web app using a cascading dual-model pipeline (ResNet50 → EfficientNetB0) for high-precision plant disease identification, achieving 90% overall accuracy.',
      github: 'https://github.com/Prakash88277/Plants-Disease-detection',
      highlights: [
        'Cascading dual-model architecture combining ResNet50 and EfficientNetB0 for accurate classification.',
        'Achieves 90% overall accuracy across plant disease detection tasks.',
        'Image preprocessing handled with OpenCV and served through a FastAPI backend.',
        'Built and packaged as a production-ready web application for real-world use.'
      ]
    },
    'resume-generator': {
      title: 'AI Resume & Cover Letter Generator',
      tags: ['Python', 'Gemini API', 'React', 'NLP'],
      desc: 'Full-stack web application generating ATS-scored resumes and job-specific cover letters with real-time preview and PDF export capabilities.',
      github: 'https://github.com/Prakash88277/AI_Resume_and_Cover_Letter_Generator',
      highlights: [
        'Generates tailored, job-specific cover letters and resume content using the Gemini API and NLP.',
        'Includes ATS scoring to help evaluate and refine resume alignment.',
        'Interactive React interface with real-time document preview.',
        'Supports PDF export powered by a Python backend.'
      ]
    },
    'job-recommendation': {
      title: 'Resume-Based Job Recommendation',
      tags: ['Python', 'N8N', 'REST API'],
      desc: 'End-to-end automated pipeline to parse resumes, scrape job listings, and match candidates using keyword extraction.',
      github: 'https://github.com/Prakash88277/FusionAI',
      highlights: [
        'Automated end-to-end workflow orchestrated with N8N and REST API integrations.',
        'Parses resumes and extracts structured candidate keywords in Python.',
        'Scrapes relevant job listings automatically across sources.',
        'Matches candidates with job openings using keyword extraction.'
      ]
    }
  };

  let lastTrigger = null;
  let hideTimer = null;

  const openModal = (projectId, trigger) => {
    const data = projectDetails[projectId];
    if (!data) return;

    clearTimeout(hideTimer);
    lastTrigger = trigger;

    titleEl.textContent = data.title;
    descEl.textContent = data.desc;
    if (githubLinkEl) {
      githubLinkEl.href = data.github;
    }

    tagsEl.innerHTML = '';
    data.tags.forEach(tag => {
      const span = document.createElement('span');
      span.className = 'tag';
      span.textContent = tag;
      tagsEl.appendChild(span);
    });

    highlightsEl.innerHTML = '';
    data.highlights.forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      highlightsEl.appendChild(li);
    });

    modal.hidden = false;
    document.body.style.overflow = 'hidden';

    requestAnimationFrame(() => {
      modal.classList.add('is-open');
      if (closeBtn) closeBtn.focus();
    });
  };

  const closeModal = () => {
    if (modal.hidden) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';

    hideTimer = setTimeout(() => {
      modal.hidden = true;
      if (lastTrigger) lastTrigger.focus();
    }, 350);
  };

  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      openModal(trigger.dataset.project, trigger);
    });
  });

  closeControls.forEach(el => {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
}

function initMobileNav() {
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if (!navToggle || !navMenu) return;

  const syncScrollLock = () => {
    document.body.style.overflow = navToggle.checked ? 'hidden' : '';
  };

  navToggle.addEventListener('change', syncScrollLock);

  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (navToggle.checked) {
        navToggle.checked = false;
        syncScrollLock();
      }
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && navToggle.checked) {
      navToggle.checked = false;
      syncScrollLock();
    }
  });
}
