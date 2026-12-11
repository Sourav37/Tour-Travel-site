/**
 * Next Journey — Tours & Travels
 * Vanilla JavaScript Implementation
 * 
 * Features:
 * 1. Wanderland-style Hero Banner Slider (Next/Prev arrow interaction & slide switching)
 * 2. IntersectionObserver scroll reveal animations
 * 3. Smooth internal anchor navigation
 * 4. Destination carousel side navigation
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ==========================================================================
     1. Wanderland Hero Banner Slide Switcher
     ========================================================================== */
  const slides = [
    {
      img: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=2560&q=95',
      title: 'AMAZON RAINFOREST & HIMALAYAN EXPEDITIONS',
      desc: 'Traverse untouched wilderness, high-altitude alpine ridges, and mystical ancient trails with handcrafted itineraries built for genuine explorers.',
      date: 'October 11, 2026',
      author: 'by Next Journey Expeditions'
    },
    {
      img: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=2560&q=95',
      title: 'KASHMIR LAKES & GLACIAL PEAKS RETREAT',
      desc: 'Wake up to morning mist drifting across cedar houseboats on Dal Lake and trek through golden pine meadows of Pahalgam and Gulmarg.',
      date: 'November 24, 2026',
      author: 'by Mountain Guides'
    },
    {
      img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2560&q=95',
      title: 'SWISS ALPS & NORWEGIAN FJORD ODYSSEY',
      desc: 'Panoramic alpine rail expeditions through snow-dusted valleys, crystal-clear glacial waters, and secluded timber lodges.',
      date: 'December 05, 2026',
      author: 'by Alpine Specialist'
    }
  ];

  let currentSlideIndex = 0;
  const heroImg1 = document.getElementById('hero-img-1');
  const heroTitle = document.getElementById('hero-headline-text');
  const heroDesc = document.getElementById('hero-desc-text');
  const heroPrevBtn = document.getElementById('hero-prev-btn');
  const heroNextBtn = document.getElementById('hero-next-btn');

  const updateSlide = (index) => {
    if (!heroImg1 || !heroTitle || !heroDesc) return;
    
    // Smooth fade effect
    heroTitle.style.opacity = '0';
    heroDesc.style.opacity = '0';
    heroImg1.style.opacity = '0';

    setTimeout(() => {
      heroImg1.src = slides[index].img;
      heroTitle.textContent = slides[index].title;
      heroDesc.textContent = slides[index].desc;
      
      heroImg1.style.opacity = '1';
      heroTitle.style.opacity = '1';
      heroDesc.style.opacity = '1';
    }, 280);
  };

  if (heroPrevBtn && heroNextBtn) {
    heroPrevBtn.addEventListener('click', () => {
      currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
      updateSlide(currentSlideIndex);
    });

    heroNextBtn.addEventListener('click', () => {
      currentSlideIndex = (currentSlideIndex + 1) % slides.length;
      updateSlide(currentSlideIndex);
    });
  }

  /* ==========================================================================
     2. Scroll Reveal Animations (Intersection Observer)
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  if (revealElements.length > 0) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealElements.forEach(el => el.classList.add('is-visible'));
    } else {
      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      });

      revealElements.forEach(el => observer.observe(el));
    }
  }

  /* ==========================================================================
     3. Smooth Anchor Scrolling
     ========================================================================== */
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#' || targetId === '#!') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const targetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset - 30;

        window.scrollTo({
          top: targetPosition,
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
      }
    });
  });

  /* ==========================================================================
     4. Destinations Next Button Carousel Effect
     ========================================================================== */
  const nextBtn = document.querySelector('.dest-next-btn');
  const destinationsRow = document.querySelector('.destinations-row');

  if (nextBtn && destinationsRow) {
    nextBtn.addEventListener('click', () => {
      destinationsRow.scrollBy({
        left: 280,
        behavior: 'smooth'
      });
    });
  }

  /* ==========================================================================
     5. Plan Your Trip — Enquiry Now Modal & Form Submission
     ========================================================================== */
  const enquiryModal = document.getElementById('enquiry-modal');
  const closeEnquiryBtn = document.getElementById('close-enquiry-modal');
  const enquiryTriggers = document.querySelectorAll('.enquiry-trigger');
  const enquiryForm = document.getElementById('trip-enquiry-form');
  const enquiryPackageSelect = document.getElementById('enq-package');
  const enquiryErrorMsg = document.getElementById('enquiry-error-msg');
  const enquirySuccessState = document.getElementById('enquiry-success-state');
  const enquirySummaryBox = document.getElementById('enquiry-summary-box');
  const sendWhatsAppBtn = document.getElementById('send-via-whatsapp-btn');
  const sendEmailBtn = document.getElementById('send-via-email-btn');
  const enquiryDoneBtn = document.getElementById('enquiry-done-btn');

  const openEnquiryModal = (packageName) => {
    if (!enquiryModal) return;
    if (enquiryForm) {
      enquiryForm.hidden = false;
    }
    if (enquirySuccessState) {
      enquirySuccessState.hidden = true;
    }
    if (enquiryErrorMsg) {
      enquiryErrorMsg.hidden = true;
    }
    if (enquiryPackageSelect && packageName) {
      const matchingOption = Array.from(enquiryPackageSelect.options).find(
        (opt) => opt.value === packageName
      );
      if (matchingOption) {
        enquiryPackageSelect.value = packageName;
      }
    }
    enquiryModal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeEnquiryModal = () => {
    if (!enquiryModal) return;
    enquiryModal.hidden = true;
    document.body.style.overflow = '';
  };

  enquiryTriggers.forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const pkg = trigger.getAttribute('data-package');
      openEnquiryModal(pkg);
    });
  });

  if (closeEnquiryBtn) {
    closeEnquiryBtn.addEventListener('click', closeEnquiryModal);
  }

  if (enquiryDoneBtn) {
    enquiryDoneBtn.addEventListener('click', () => {
      if (enquiryForm) enquiryForm.reset();
      closeEnquiryModal();
    });
  }

  if (enquiryModal) {
    enquiryModal.addEventListener('click', (e) => {
      if (e.target === enquiryModal) closeEnquiryModal();
    });
  }

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(enquiryForm);
      const name = (data.get('name') || '').toString().trim();
      const phone = (data.get('phone') || '').toString().trim();
      const email = (data.get('email') || '').toString().trim();
      const pkg = (data.get('package') || '').toString().trim();
      const departure = (data.get('departure') || 'Not specified').toString().trim() || 'Not specified';
      const travelDate = (data.get('travelDate') || '').toString().trim();
      const duration = (data.get('duration') || '').toString().trim();
      const travellers = (data.get('travellers') || 'Not specified').toString().trim() || 'Not specified';
      const stayPreference = (data.get('stayPreference') || '').toString().trim();
      const budget = (data.get('budget') || '').toString().trim();
      const notes = (data.get('notes') || 'None').toString().trim() || 'None';

      if (!name || !phone || !email || !travelDate) {
        if (enquiryErrorMsg) {
          enquiryErrorMsg.textContent = 'Please fill in your Full Name, Phone/WhatsApp, Email, and Preferred Travel Date.';
          enquiryErrorMsg.hidden = false;
        }
        return;
      }

      if (enquiryErrorMsg) enquiryErrorMsg.hidden = true;

      const summaryLines = [
        `Name: ${name}`,
        `Phone / WhatsApp: ${phone}`,
        `Email: ${email}`,
        `Package / Destination: ${pkg}`,
        `Departure City: ${departure}`,
        `Preferred Date: ${travelDate}`,
        `Duration: ${duration}`,
        `Travellers: ${travellers}`,
        `Stay Preference: ${stayPreference}`,
        `Budget (Per Person): ${budget}`,
        `Special Requirements: ${notes}`
      ];

      if (enquirySummaryBox) {
        enquirySummaryBox.innerHTML = '';
        summaryLines.forEach((line) => {
          const [label, ...rest] = line.split(': ');
          const row = document.createElement('div');
          const strong = document.createElement('strong');
          strong.textContent = `${label}: `;
          row.appendChild(strong);
          row.appendChild(document.createTextNode(rest.join(': ')));
          enquirySummaryBox.appendChild(row);
        });
      }

      const plainText = `New Trip Enquiry for Next Journey Super Admin:\n\n${summaryLines.join('\n')}`;
      if (sendWhatsAppBtn) {
        sendWhatsAppBtn.href = `https://wa.me/919876543210?text=${encodeURIComponent(plainText)}`;
      }
      if (sendEmailBtn) {
        sendEmailBtn.href = `mailto:wander@nextjourney.in?subject=${encodeURIComponent(`Trip Enquiry: ${pkg} — ${name}`)}&body=${encodeURIComponent(plainText)}`;
      }

      enquiryForm.hidden = true;
      if (enquirySuccessState) enquirySuccessState.hidden = false;
    });
  }

  /* ==========================================================================
     6. Footer Policies Modal
     ========================================================================== */
  const policyModal = document.getElementById('policy-modal');
  const closePolicyBtn = document.getElementById('close-policy-modal');
  const policyTitleEl = document.getElementById('policy-modal-title');
  const policyBodyEl = document.getElementById('policy-modal-body');
  const policyTriggers = document.querySelectorAll('.policy-trigger');

  const policyContent = {
    privacy: {
      title: 'Privacy Policy',
      body: `<p>Next Journey Tours &amp; Travels respects your privacy and protects all personal and travel details you share through our Trip Enquiry Form.</p>
        <h4>Information We Collect</h4>
        <p>We collect your name, contact details, travel dates, and preferences solely to prepare customized holiday itineraries and coordinate bookings.</p>
        <h4>Data Protection</h4>
        <p>Your information is never sold or shared with unauthorized third parties and is used exclusively by our travel concierge and verified hospitality partners.</p>`
    },
    terms: {
      title: 'Terms & Conditions',
      body: `<p>All itineraries and package prices listed on Next Journey Tours &amp; Travels are subject to availability at the time of booking confirmation.</p>
        <h4>Bookings &amp; Payments</h4>
        <p>A booking is confirmed upon receipt of the advance deposit specified in your custom itinerary quote. Balance payments are due prior to departure.</p>
        <h4>Travel Documents</h4>
        <p>Travellers are responsible for carrying valid government-issued photo IDs, permits, or travel documents required for domestic and international routes.</p>`
    },
    cancellation: {
      title: 'Cancellation Policy',
      body: `<p>We understand travel plans can change. Cancellations must be communicated in writing via email or WhatsApp to our support team.</p>
        <h4>Refund Schedule</h4>
        <p>Cancellations made 30+ days prior to departure are eligible for a full refund minus non-refundable booking fees. Cancellations within 15&ndash;29 days incur a 25% fee; within 7&ndash;14 days incur a 50% fee.</p>`
    }
  };

  const closePolicyModal = () => {
    if (!policyModal) return;
    policyModal.hidden = true;
    document.body.style.overflow = '';
  };

  policyTriggers.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const key = link.getAttribute('data-policy');
      const content = policyContent[key];
      if (!content || !policyModal) return;
      if (policyTitleEl) policyTitleEl.textContent = content.title;
      if (policyBodyEl) policyBodyEl.innerHTML = content.body;
      policyModal.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  if (closePolicyBtn) {
    closePolicyBtn.addEventListener('click', closePolicyModal);
  }

  if (policyModal) {
    policyModal.addEventListener('click', (e) => {
      if (e.target === policyModal) closePolicyModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (enquiryModal && !enquiryModal.hidden) closeEnquiryModal();
      if (policyModal && !policyModal.hidden) closePolicyModal();
    }
  });

  /* ==========================================================================
     7. Hero Airplane Scroll-Down Animation & Global Light Parallax Background
     ========================================================================== */
  const heroScrollPlane = document.getElementById('hero-scroll-plane');
  const destinationsSection = document.getElementById('destinations');

  if (heroScrollPlane && destinationsSection) {
    heroScrollPlane.addEventListener('click', (e) => {
      e.preventDefault();
      heroScrollPlane.classList.add('is-flying');

      const targetPosition = destinationsSection.getBoundingClientRect().top + window.pageYOffset - 20;
      setTimeout(() => {
        window.scrollTo({
          top: targetPosition,
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
      }, prefersReducedMotion ? 0 : 180);

      setTimeout(() => {
        heroScrollPlane.classList.remove('is-flying');
      }, 900);
    });
  }

  if (!prefersReducedMotion) {
    let parallaxTicking = false;
    window.addEventListener('scroll', () => {
      if (!parallaxTicking) {
        window.requestAnimationFrame(() => {
          const offset = -(window.pageYOffset * 0.15);
          document.body.style.backgroundPosition = `center ${offset}px`;
          parallaxTicking = false;
        });
        parallaxTicking = true;
      }
    }, { passive: true });
  }
});
