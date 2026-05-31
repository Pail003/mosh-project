
// ===== MARQUEE ANIMATION FIX =====
document.addEventListener('DOMContentLoaded', function() {
  const marqueeContent = document.querySelector('.marquee-content');
  
  // Duplicate content for seamless loop
  if (marqueeContent) {
    const html = marqueeContent.innerHTML;
    marqueeContent.innerHTML = html + html;
  }
});

// ===== SLIDER HANDLE INTERACTION =====
const sliderHandle = document.querySelector('.slider-handle');
const dividerLine = document.querySelector('.divider-line');

if (sliderHandle && dividerLine) {
  let isDragging = false;
  
  sliderHandle.addEventListener('mousedown', () => {
    isDragging = true;
    sliderHandle.style.cursor = 'grabbing';
  });
  
  document.addEventListener('mouseup', () => {
    isDragging = false;
    sliderHandle.style.cursor = 'grab';
  });
  
  dividerLine.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    
    const rect = dividerLine.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    
    sliderHandle.style.left = percentage + '%';
    sliderHandle.style.marginLeft = '-10px';
  });
}

// ===== SMOOTH SCROLL OFFSET FOR FIXED HEADERS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ===== ANIMATION ON SCROLL =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe all sections and cards
document.querySelectorAll('section, .stat-card, .video-card, .story-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// ===== VIDEO CARD CLICK EFFECTS =====
document.querySelectorAll('.video-card').forEach(card => {
  card.addEventListener('click', function() {
    this.style.transform = 'scale(0.98)';
    setTimeout(() => {
      this.style.transform = '';
    }, 200);
  });
});

// ===== MOBILE TOUCH OPTIMIZATION =====
if (window.innerWidth <= 768) {
  // Disable hover effects on mobile for better performance
  document.querySelectorAll('.video-card').forEach(card => {
    card.style.transition = 'none';
  });
}

// ===== RESPONSIVE MARQUEE TEXT SPEED =====
const marqueeSection = document.querySelector('.marquee-section');
if (marqueeSection) {
  const updateMarqueeSpeed = () => {
    const marqueeContent = document.querySelector('.marquee-content');
    if (window.innerWidth <= 768) {
      marqueeContent.style.animationDuration = '20s';
    } else {
      marqueeContent.style.animationDuration = '30s';
    }
  };
  
  updateMarqueeSpeed();
  window.addEventListener('resize', updateMarqueeSpeed);
}

// ===== STORY CARD HOVER EFFECT =====
document.querySelectorAll('.story-card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.borderColor = '#FF3333';
    this.style.boxShadow = '0 15px 40px rgba(255, 51, 51, 0.15)';
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.borderColor = '#356852';
    this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.03)';
  });
});

// ===== FOOTER ANIMATION =====
const footer = document.querySelector('.footer');
if (footer) {
  const silhouettes = document.querySelectorAll('.silhouette');
  
  window.addEventListener('scroll', () => {
    const scrollAmount = window.scrollY;
    silhouettes.forEach((sil, index) => {
      sil.style.transform = `translateY(${-scrollAmount * 0.1}px)`;
    });
  });
}

// ===== HANDLE MATERIAL ITEMS ANIMATION =====
document.querySelectorAll('.material-item').forEach((item, index) => {
  item.style.animation = `slideIn 0.6s ease ${index * 0.15}s both`;
});

// Add animation keyframes dynamically
if (!document.querySelector('style[data-animations]')) {
  const styleSheet = document.createElement('style');
  styleSheet.setAttribute('data-animations', 'true');
  styleSheet.textContent = `
    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `;
  document.head.appendChild(styleSheet);
}

// ===== CARD BORDER COLOR ANIMATION =====
document.querySelectorAll('.stat-card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.boxShadow = '0 15px 50px rgba(53, 104, 82, 0.2)';
    this.style.transform = 'translateY(-8px)';
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.03)';
    this.style.transform = 'translateY(0)';
  });
});

// ===== PRELOAD FONTS =====
if ('fonts' in document) {
  Promise.all([
    document.fonts.load('700 1em "Orbitron"'),
    document.fonts.load('400 1em "Inter"')
  ]).then(() => {
    document.body.classList.add('fonts-loaded');
  });
}
