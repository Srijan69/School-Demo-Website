document.addEventListener("DOMContentLoaded", () => {
    // Register GSAP Plugins
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
  
    // Lenis Smooth Scroll Setup
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      smoothTouch: false,
      touchMultiplier: 2,
    });
  
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  
    // Connect Lenis to GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  
    // Preloader Animation
    const preloader = document.querySelector('.preloader');
    const preloaderBar = document.querySelector('.preloader-bar-inner');
    const preloaderLogo = document.querySelector('.preloader-logo');
  
    const preloaderTl = gsap.timeline({
      onComplete: () => {
        gsap.to(preloader, {
          yPercent: -100,
          duration: 1,
          ease: 'power4.inOut',
          onComplete: () => {
            preloader.style.display = 'none';
            initHeroAnimation();
          }
        });
      }
    });
  
    preloaderTl
      .to(preloaderBar, {
        width: '100%',
        duration: 2,
        ease: 'power2.inOut'
      })
      .to(preloaderLogo, {
        opacity: 0,
        y: -20,
        duration: 0.5
      }, '-=0.3');
  
    // Hero Animation Function
    function initHeroAnimation() {
      const heroTl = gsap.timeline();
      
      heroTl
        .fromTo('.hero-bg img', { scale: 1.2 }, { scale: 1, duration: 2, ease: 'power3.out' }, 0)
        .fromTo('.hero-subtitle', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, 0.5)
        .fromTo('.hero-line span', { yPercent: 100 }, { yPercent: 0, duration: 1.2, ease: 'power3.out', stagger: 0.1 }, 0.7)
        .fromTo('.hero-tagline', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, 1.2)
        .fromTo('.hero-description', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, 1.4)
        .fromTo('.hero-cta', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, 1.6)
        .fromTo('.hero-scroll-indicator', { opacity: 0 }, { opacity: 1, duration: 1, ease: 'power3.out' }, 2);
    }
  
    // Navbar Scroll Behavior
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  
    // Active Navigation Link Tracking
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.navbar-links a, .mobile-menu a');
    
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - sectionHeight / 3)) {
          current = section.getAttribute('id');
        }
      });
  
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === current) {
          link.classList.add('active');
        }
      });
    });
  
    // Smooth Scroll Navigation
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('data-section');
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
          lenis.scrollTo(targetSection);
        }
        
        // Close mobile menu if open
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  
    // Hamburger Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      
      if (mobileMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    });
  
    // Scroll-Triggered Animations
    // About Section
    gsap.from('.about-image-wrapper', {
      scrollTrigger: {
        trigger: '#about',
        start: 'top 80%',
      },
      x: -80,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out'
    });
  
    gsap.from('.about-content', {
      scrollTrigger: {
        trigger: '#about',
        start: 'top 80%',
      },
      x: 80,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out'
    });
  
    gsap.from('.about-image-accent', {
      scrollTrigger: {
        trigger: '#about',
        start: 'top 80%',
      },
      scale: 0,
      opacity: 0,
      duration: 1,
      delay: 0.5,
      ease: 'power3.out'
    });
  
    // Programs Section
    gsap.from('#academics .section-label, #academics .section-title, #academics .section-subtitle', {
      scrollTrigger: {
        trigger: '#academics',
        start: 'top 85%',
      },
      y: 30,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: 'power3.out'
    });
  
    gsap.from('.program-card', {
      scrollTrigger: {
        trigger: '.programs-grid',
        start: 'top 85%',
      },
      y: 60,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: 'power3.out'
    });
  
    // Why Choose Us Section
    gsap.from('#why-us .section-label, #why-us .section-title', {
      scrollTrigger: {
        trigger: '#why-us',
        start: 'top 85%',
      },
      y: 30,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: 'power3.out'
    });
  
    gsap.from('.feature-item', {
      scrollTrigger: {
        trigger: '.features-grid',
        start: 'top 85%',
      },
      y: 40,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: 'power3.out'
    });
  
    // Campus Gallery Section
    gsap.from('#campus .section-label, #campus .section-title', {
      scrollTrigger: {
        trigger: '#campus',
        start: 'top 85%',
      },
      y: 30,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: 'power3.out'
    });
  
    gsap.from('.gallery-item', {
      scrollTrigger: {
        trigger: '.campus-gallery',
        start: 'top 85%',
      },
      y: 40,
      opacity: 0,
      scale: 0.95,
      duration: 1,
      stagger: 0.1,
      ease: 'power3.out'
    });
  
    // Admissions Section
    gsap.from('.admissions-left', {
      scrollTrigger: {
        trigger: '#admissions',
        start: 'top 80%',
      },
      x: -60,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out'
    });
  
    gsap.from('.step-item', {
      scrollTrigger: {
        trigger: '.admission-steps',
        start: 'top 85%',
      },
      x: -30,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: 'power3.out'
    });
  
    gsap.from('.admissions-cta-card', {
      scrollTrigger: {
        trigger: '.admissions-right',
        start: 'top 80%',
      },
      x: 60,
      opacity: 0,
      scale: 0.95,
      duration: 1.2,
      ease: 'power3.out'
    });
  
    // Faculty Section
    gsap.from('.faculty-card', {
      scrollTrigger: {
        trigger: '.faculty-grid',
        start: 'top 85%',
      },
      y: 50,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: 'power3.out'
    });
  
    // Testimonials Section
    gsap.from('.testimonial-card', {
      scrollTrigger: {
        trigger: '.testimonials-track',
        start: 'top 85%',
      },
      y: 40,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: 'power3.out'
    });
  
    // Contact Section
    gsap.from('.contact-info', {
      scrollTrigger: {
        trigger: '#contact',
        start: 'top 80%',
      },
      x: -60,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out'
    });
  
    gsap.from('.contact-form', {
      scrollTrigger: {
        trigger: '#contact',
        start: 'top 80%',
      },
      x: 60,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out'
    });
  
    // Footer
    gsap.from('.footer-grid > div', {
      scrollTrigger: {
        trigger: '.footer',
        start: 'top 90%',
      },
      y: 30,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: 'power3.out'
    });
  
    // Parallax Effects
    gsap.to('.hero-bg', {
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      },
      yPercent: 30,
      ease: 'none'
    });
  
    gsap.to('.about-image-wrapper img', {
      scrollTrigger: {
        trigger: '#about',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      },
      yPercent: 10,
      ease: 'none'
    });
  
    const galleryItems = document.querySelectorAll('.gallery-item img');
    galleryItems.forEach(img => {
      gsap.to(img, {
        scrollTrigger: {
          trigger: img.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        },
        yPercent: 5,
        ease: 'none'
      });
    });
  
    // Testimonial Slider
    const track = document.querySelector('.testimonials-track');
    const prevBtn = document.querySelector('.testimonial-prev');
    const nextBtn = document.querySelector('.testimonial-next');
    let currentSlide = 0;
    const totalSlides = document.querySelectorAll('.testimonial-card').length;
  
    function getVisibleSlides() {
      if (window.innerWidth <= 768) return 1;
      if (window.innerWidth <= 992) return 2;
      return 3;
    }
  
    function updateSlider() {
      const visibleSlides = getVisibleSlides();
      const maxSlide = Math.max(0, totalSlides - visibleSlides);
      currentSlide = Math.min(currentSlide, maxSlide);
      const slideWidth = 100 / visibleSlides;
      gsap.to(track, {
        xPercent: -currentSlide * slideWidth,
        duration: 0.6,
        ease: 'power3.out'
      });
    }
  
    if (prevBtn && nextBtn) {
      prevBtn.addEventListener('click', () => {
        if (currentSlide > 0) {
          currentSlide--;
          updateSlider();
        }
      });
      nextBtn.addEventListener('click', () => {
        const visibleSlides = getVisibleSlides();
        if (currentSlide < totalSlides - visibleSlides) {
          currentSlide++;
          updateSlider();
        }
      });
    }
  
    window.addEventListener('resize', updateSlider);
  
    // Counter Animation for Stats
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'));
      const suffix = stat.getAttribute('data-suffix');
      
      gsap.to(stat, {
        scrollTrigger: {
          trigger: '.about-stats',
          start: 'top 80%',
          once: true
        },
        innerHTML: target,
        duration: 2,
        ease: 'power2.out',
        snap: { innerHTML: 1 },
        onUpdate: function() {
          stat.innerHTML = Math.round(this.targets()[0].innerHTML) + suffix;
        }
      });
    });
  
  });
