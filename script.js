/**
 * Next Journey — Tours & Travels
 * Upgraded Aesthetic & Motion JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ==========================================================================
     1. Hero Banner Slide Switcher (Arrows, Dots & Gentle Auto-Play)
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
  const heroSection = document.getElementById('hero');
  const heroImg1 = document.getElementById('hero-img-1');
  const heroTitle = document.getElementById('hero-headline-text');
  const heroDesc = document.getElementById('hero-desc-text');
  const heroPrevBtn = document.getElementById('hero-prev-btn');
  const heroNextBtn = document.getElementById('hero-next-btn');
  const slideDots = document.querySelectorAll('.slide-dot');

  const syncDots = (index) => {
    slideDots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
  };

  const updateSlide = (index) => {
    if (!heroImg1 || !heroTitle || !heroDesc) return;
    currentSlideIndex = index;
    syncDots(index);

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
    }, 260);
  };

  if (heroPrevBtn && heroNextBtn) {
    heroPrevBtn.addEventListener('click', () => {
      updateSlide((currentSlideIndex - 1 + slides.length) % slides.length);
    });

    heroNextBtn.addEventListener('click', () => {
      updateSlide((currentSlideIndex + 1) % slides.length);
    });
  }

  slideDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.getAttribute('data-slide'));
      if (!Number.isNaN(idx) && idx !== currentSlideIndex) {
        updateSlide(idx);
      }
    });
  });

  if (!prefersReducedMotion && heroSection) {
    let slideTimer = setInterval(() => {
      updateSlide((currentSlideIndex + 1) % slides.length);
    }, 6500);

    heroSection.addEventListener('mouseenter', () => clearInterval(slideTimer));
    heroSection.addEventListener('mouseleave', () => {
      clearInterval(slideTimer);
      slideTimer = setInterval(() => {
        updateSlide((currentSlideIndex + 1) % slides.length);
      }, 6500);
    });
  }

  /* ==========================================================================
     2. Sticky Floating Glass Navbar & Mobile Navigation Drawer
     ========================================================================== */
  const stickyNav = document.getElementById('sticky-glass-nav');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileOpenBtns = [
    document.getElementById('mobile-menu-open'),
    document.getElementById('hero-mobile-open')
  ].filter(Boolean);
  const mobileCloseBtn = document.getElementById('mobile-menu-close');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  const closeMobileDrawer = () => {
    if (!mobileDrawer) return;
    mobileDrawer.hidden = true;
    document.body.style.overflow = '';
  };

  mobileOpenBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!mobileDrawer) return;
      mobileDrawer.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  if (mobileCloseBtn) {
    mobileCloseBtn.addEventListener('click', closeMobileDrawer);
  }

  if (mobileDrawer) {
    mobileDrawer.addEventListener('click', (e) => {
      if (e.target === mobileDrawer) closeMobileDrawer();
    });
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', closeMobileDrawer);
  });

  /* ==========================================================================
     3. Scroll Reveal Animations (Intersection Observer)
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  if (revealElements.length > 0) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealElements.forEach((el) => el.classList.add('is-visible'));
    } else {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.1,
          rootMargin: '0px 0px -36px 0px'
        }
      );

      revealElements.forEach((el) => observer.observe(el));
    }
  }

  /* ==========================================================================
     4. Smooth Anchor Scrolling & Destination Category Filter
     ========================================================================== */
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach((link) => {
    link.addEventListener('click', function (e) {
      if (this.classList.contains('enquiry-trigger') || this.classList.contains('policy-trigger')) {
        return;
      }
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#' || targetId === '#!') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const targetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset - 70;
        window.scrollTo({
          top: Math.max(0, targetPosition),
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
      }
    });
  });

  const filterPills = document.querySelectorAll('.filter-pill');
  const prevDestBtn = document.querySelector('.dest-prev-btn');
  const nextBtn = document.querySelector('.dest-next-btn');
  const destinationsOwlEl = document.getElementById('destinations-owl');
  const allDestCards = destinationsOwlEl
    ? Array.from(destinationsOwlEl.querySelectorAll('.dest-card-box')).map((card) => card.cloneNode(true))
    : [];

  const getItemsPerView = () => {
    const w = window.innerWidth;
    if (w >= 1101) return 4;
    if (w >= 641) return 2;
    return 1;
  };

  const updateCarouselArrows = (cardCount) => {
    const hideArrows = cardCount <= getItemsPerView();
    if (prevDestBtn) prevDestBtn.classList.toggle('is-hidden', hideArrows);
    if (nextBtn) nextBtn.classList.toggle('is-hidden', hideArrows);
  };

  const initOwlDestinations = (cardsToShow) => {
    if (!destinationsOwlEl || typeof window.jQuery === 'undefined' || !window.jQuery.fn.owlCarousel) {
      updateCarouselArrows(cardsToShow.length);
      return;
    }

    const $owl = window.jQuery(destinationsOwlEl);
    if ($owl.hasClass('owl-loaded')) {
      $owl.trigger('destroy.owl.carousel');
    }

    destinationsOwlEl.innerHTML = '';
    cardsToShow.forEach((card) => {
      const clone = card.cloneNode(true);
      clone.classList.add('is-visible');
      destinationsOwlEl.appendChild(clone);
    });

    // Re-bind enquiry triggers inside cloned cards
    destinationsOwlEl.querySelectorAll('.enquiry-trigger').forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const pkg = trigger.getAttribute('data-package');
        if (typeof openEnquiryModal === 'function') openEnquiryModal(pkg);
      });
    });

    const itemsPerView = getItemsPerView();
    const canLoop = cardsToShow.length > itemsPerView;

    $owl.owlCarousel({
      loop: canLoop,
      margin: 22,
      nav: false,
      dots: false,
      smartSpeed: 550,
      responsive: {
        0: { items: 1 },
        641: { items: 2 },
        1101: { items: 4 }
      }
    });

    updateCarouselArrows(cardsToShow.length);
  };

  let activeFilterCount = allDestCards.length;
  initOwlDestinations(allDestCards);

  if (prevDestBtn) {
    prevDestBtn.addEventListener('click', () => {
      if (typeof window.jQuery !== 'undefined' && destinationsOwlEl) {
        window.jQuery(destinationsOwlEl).trigger('prev.owl.carousel');
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (typeof window.jQuery !== 'undefined' && destinationsOwlEl) {
        window.jQuery(destinationsOwlEl).trigger('next.owl.carousel');
      }
    });
  }

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      filterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      const filter = pill.getAttribute('data-filter');
      const filtered =
        filter === 'all'
          ? allDestCards
          : allDestCards.filter((card) => card.getAttribute('data-category') === filter);
      activeFilterCount = filtered.length;
      initOwlDestinations(filtered);
    });
  });

  window.addEventListener('resize', () => {
    updateCarouselArrows(activeFilterCount);
  });

  /* ==========================================================================
     5. Hero Airplane Scroll-Down Animation & Global Light Parallax
     ========================================================================== */
  const heroScrollPlane = document.getElementById('hero-scroll-plane');
  const destinationsSection = document.getElementById('destinations');

  if (heroScrollPlane && destinationsSection) {
    heroScrollPlane.addEventListener('click', (e) => {
      e.preventDefault();
      heroScrollPlane.classList.add('is-flying');

      const targetPosition = destinationsSection.getBoundingClientRect().top + window.pageYOffset - 70;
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

  let scrollTicking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.pageYOffset;

          if (stickyNav && heroSection) {
            const threshold = heroSection.offsetHeight * 0.62;
            stickyNav.classList.toggle('is-visible', scrollY > threshold);
          }

          if (!prefersReducedMotion) {
            const offset = -(scrollY * 0.14);
            document.body.style.backgroundPosition = `center ${offset}px`;
          }

          scrollTicking = false;
        });
        scrollTicking = true;
      }
    },
    { passive: true }
  );

  /* ==========================================================================
     6. Plan Your Trip — Enquiry Now Modal & Super Admin Form Submission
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
    closeMobileDrawer();
    if (enquiryForm) enquiryForm.hidden = false;
    if (enquirySuccessState) enquirySuccessState.hidden = true;
    if (enquiryErrorMsg) enquiryErrorMsg.hidden = true;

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

  if (closeEnquiryBtn) closeEnquiryBtn.addEventListener('click', closeEnquiryModal);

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
      const departure = (data.get('departure') || '').toString().trim() || 'Not specified';
      const travelDate = (data.get('travelDate') || '').toString().trim();
      const duration = (data.get('duration') || '').toString().trim();
      const travellers = (data.get('travellers') || '').toString().trim() || 'Not specified';
      const stayPreference = (data.get('stayPreference') || '').toString().trim();
      const budget = (data.get('budget') || '').toString().trim();
      const notes = (data.get('notes') || '').toString().trim() || 'None';

      if (!name || !phone || !email || !travelDate) {
        if (enquiryErrorMsg) {
          enquiryErrorMsg.textContent =
            'Please fill in your Full Name, Phone/WhatsApp, Email, and Preferred Travel Date.';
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
        sendEmailBtn.href = `mailto:wander@nextjourney.in?subject=${encodeURIComponent(
          `Trip Enquiry: ${pkg} — ${name}`
        )}&body=${encodeURIComponent(plainText)}`;
      }

      enquiryForm.hidden = true;
      if (enquirySuccessState) enquirySuccessState.hidden = false;
    });
  }

  /* ==========================================================================
     7. Footer Policies Modal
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

  if (closePolicyBtn) closePolicyBtn.addEventListener('click', closePolicyModal);

  if (policyModal) {
    policyModal.addEventListener('click', (e) => {
      if (e.target === policyModal) closePolicyModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (enquiryModal && !enquiryModal.hidden) closeEnquiryModal();
      if (policyModal && !policyModal.hidden) closePolicyModal();
      if (mobileDrawer && !mobileDrawer.hidden) closeMobileDrawer();
    }
  });
});
