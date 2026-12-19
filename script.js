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
