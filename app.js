/*
  ========================================================================
  Premium portfolio application script for Rakshiya J
  Features: Theme Manager, Canvas Particles, Typist, Form Validator,
            Intersection Observer, Modals, Scroll Progress
  ========================================================================
*/

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. THEME MANAGER (DARK / LIGHT TOGGLE)
  // ==========================================
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  
  // Sun SVG Path
  const sunPath = `<path class="sun-icon" d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0s-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.01c.39-.39.39-1.03 0-1.41s-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z"/>`;
  
  // Moon SVG Path
  const moonPath = `<path class="moon-icon" d="M12.3 22h-.1c-5.5 0-10-4.5-10-10 0-4.8 3.5-9 8.3-9.9.5-.1.9.3.8.8-.5 1.5-.1 3.2.9 4.6 1.2 1.7 3.1 2.7 5.1 2.7.8 0 1.6-.1 2.4-.4.5-.2 1 .2.8.7-.9 4.7-5.1 8.1-9.8 8.1h-1.6c1.1.9 2.5 1.4 4 1.4 3.9 0 7-3.1 7-7 0-.4.3-.7.7-.7.2 0 .5.1.6.3 1.8 2.8 1.4 6.7-1.1 9.2-2.1 2-4.9 3-7.7 3z"/>`;

  // Get user's saved theme preference or default to Dark
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    
    // Update particle colors on theme switch
    if (typeof updateParticleColor === 'function') {
      updateParticleColor(newTheme);
    }
  });

  function updateThemeIcon(theme) {
    if (theme === 'light') {
      themeIcon.innerHTML = moonPath;
    } else {
      themeIcon.innerHTML = sunPath;
    }
  }

  // ==========================================
  // 2. CANVAS PARTICLE SYSTEM
  // ==========================================
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let particleColor = 'rgba(168, 85, 247, '; // Purple color base
  let connectionColor = 'rgba(168, 85, 247, ';

  function initCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Choose particle density based on screen size
    const particleCount = Math.min(Math.floor((canvas.width * canvas.height) / 15000), 80);
    particles = [];
    
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1
      });
    }
  }

  function updateParticleColor(theme) {
    if (theme === 'light') {
      particleColor = 'rgba(112, 26, 117, '; // Darker violet in light mode
      connectionColor = 'rgba(112, 26, 117, ';
    } else {
      particleColor = 'rgba(168, 85, 247, '; // Bright neon purple in dark mode
      connectionColor = 'rgba(168, 85, 247, ';
    }
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const theme = document.documentElement.getAttribute('data-theme') || 'dark';
    updateParticleColor(theme);

    // Draw and animate particles
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      
      p.x += p.vx;
      p.y += p.vy;

      // Bounce on border
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = particleColor + '0.4)';
      ctx.fill();

      // Connect close particles with lines
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);

        if (dist < 130) {
          const alpha = (1 - dist / 130) * 0.15;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = connectionColor + alpha + ')';
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(drawParticles);
  }

  // Handle Resize with throttling
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      initCanvas();
    }, 200);
  });

  // Start Canvas Animation
  initCanvas();
  drawParticles();


  // ==========================================
  // 3. ROLE ROTATING TYPING EFFECT
  // ==========================================
  const roles = [
    "Java Developer",
    "Backend Developer",
    "Full Stack Learner",
    "Cybersecurity Enthusiast",
    "Problem Solver"
  ];
  
  const rotatorSpan = document.getElementById('role-rotator');
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 80;

  function typeRoles() {
    const currentWord = roles[roleIndex];
    
    if (isDeleting) {
      // Remove character
      rotatorSpan.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 40; // Erase faster
    } else {
      // Add character
      rotatorSpan.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 90; // Standard typing speed
    }

    // Checking typing state thresholds
    if (!isDeleting && charIndex === currentWord.length) {
      isDeleting = true;
      typingSpeed = 2000; // Pause after word completes
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500; // Pause before typing next word
    }

    setTimeout(typeRoles, typingSpeed);
  }

  // Kickoff rotating typing animation
  typeRoles();


  // ==========================================
  // 4. SCROLL REVEAL (INTERSECTION OBSERVER)
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Trigger once
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });


  // ==========================================
  // 5. SCROLL PROGRESS & SCROLL TO TOP
  // ==========================================
  const progressBar = document.getElementById('scroll-progress-bar');
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  const navLinks = document.querySelectorAll('nav a');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    // Scroll progress bar
    const scrollTotal = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollTotal > 0) {
      const scrollPercentage = (window.scrollY / scrollTotal) * 100;
      progressBar.style.width = scrollPercentage + '%';
    }

    // Scroll to top button visibility
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }

    // Highlight nav link on scroll
    let currentActiveSectionId = '';
    sections.forEach(sec => {
      const secTop = sec.offsetTop - 120;
      const secHeight = sec.offsetHeight;
      if (window.scrollY >= secTop && window.scrollY < secTop + secHeight) {
        currentActiveSectionId = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentActiveSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });


  // ==========================================
  // 6. MOBILE NAVIGATION OVERLAY SYSTEM
  // ==========================================
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  menuToggle.addEventListener('click', () => {
    const isActive = mobileMenu.classList.toggle('active');
    mobileMenu.setAttribute('aria-hidden', !isActive);
    
    // Toggle hamburger icon animation
    if (isActive) {
      menuToggle.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      `;
    } else {
      menuToggle.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      `;
    }
  });

  // Close overlay on nav click
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
      mobileMenu.setAttribute('aria-hidden', 'true');
      menuToggle.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      `;
    });
  });


  // ==========================================
  // 7. PROJECT DETAILS MODALS
  // ==========================================
  const modalTriggers = document.querySelectorAll('.modal-trigger');
  const closeButtons = document.querySelectorAll('.modal-close');
  const modals = document.querySelectorAll('.project-modal');

  modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      const projectId = e.target.getAttribute('data-project');
      const targetModal = document.getElementById(`modal-${projectId}`);
      if (targetModal) {
        targetModal.classList.add('active');
        targetModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Lock scrolling
      }
    });
  });

  function closeModal(modal) {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = 'auto'; // Re-enable scrolling
  }

  closeButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const modal = e.target.closest('.project-modal');
      closeModal(modal);
    });
  });

  // Close when clicking outside content box
  modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal(modal);
      }
    });
  });

  // Close modal on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      modals.forEach(modal => {
        if (modal.classList.contains('active')) {
          closeModal(modal);
        }
      });
    }
  });


  // ==========================================
  // 8. CONTACT FORM - EMAILJS INTEGRATION
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  // EmailJS configuration variables
  // IMPORTANT: The user must replace these values with their actual EmailJS dashboard credentials
  const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';    // Retrieve from Account > API Keys
  const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';    // Retrieve from Email Services
  const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // Retrieve from Email Templates

  // Initialize EmailJS if configured
  if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Clear previous feedbacks
    formFeedback.className = 'form-feedback';
    formFeedback.textContent = '';

    const nameVal = document.getElementById('name').value.trim();
    const emailVal = document.getElementById('email').value.trim();
    const subjectVal = document.getElementById('subject').value.trim();
    const messageVal = document.getElementById('message').value.trim();

    // Client-side validation
    if (!nameVal || !emailVal || !subjectVal || !messageVal) {
      formFeedback.classList.add('error');
      formFeedback.textContent = 'All fields are required. Please fill them out before sending.';
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailVal)) {
      formFeedback.classList.add('error');
      formFeedback.textContent = 'Please enter a valid email address.';
      return;
    }

    // Disable button & indicate loading state
    const submitBtn = contactForm.querySelector('.form-submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    // EmailJS Template Parameters mapping
    const templateParams = {
      from_name: nameVal,
      from_email: emailVal,
      subject: subjectVal,
      message: messageVal,
      to_email: 'rakshiya27@gmail.com'
    };

    // If EmailJS is configured, send actual email
    if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
      emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
        .then(() => {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
          formFeedback.classList.add('success');
          formFeedback.textContent = 'Thank you for reaching out. Your message has been sent successfully.';
          contactForm.reset();
        })
        .catch((err) => {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
          formFeedback.classList.add('error');
          formFeedback.textContent = 'Oops! Failed to send email. Please check configuration or try again.';
          console.error('EmailJS Error details:', err);
        });
    } else {
      // Mock mode fallback for local test previews
      console.warn('EmailJS: Config variables are placeholder. Simulating contact delivery.');
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        formFeedback.classList.add('success');
        formFeedback.textContent = 'Thank you for reaching out. Your message has been sent successfully.';
        contactForm.reset();
      }, 1200);
    }
  });

});
