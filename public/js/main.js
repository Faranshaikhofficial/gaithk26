/**
 * GANITH 2026 – PANCHTATVA: THE COSMIC SYNTHESIS
 * Main Frontend Interactions & Event Management
 * Mathematics and Statistics Association (MSA) – PCACS
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initPanchtatvaCards();
  initStatsCountUp();
  initEventsGrid();
  initScheduleTimeline();
  initModal();
  initFAQ();
  initScrollAnimations();
});

/* =========================================================================
   1. NAVIGATION & SCROLL ACTIVE LINKS
   ========================================================================= */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileToggle = document.getElementById('mobileNavToggle');
  const navMenu = document.getElementById('navMenu');

  // Mobile menu toggle (uses CSS class so desktop layout never breaks on resize)
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('mobile-open');
      mobileToggle.textContent = isOpen ? '✕' : '☰';
      mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close menu on link click
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('mobile-open');
        mobileToggle.textContent = '☰';
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && navMenu.classList.contains('mobile-open')) {
        navMenu.classList.remove('mobile-open');
        mobileToggle.textContent = '☰';
      }
    });
  }

  // Hero scroll down cue
  const scrollCue = document.getElementById('heroScrollCue');
  if (scrollCue) {
    scrollCue.addEventListener('click', () => {
      const target = document.getElementById('about') || document.getElementById('stats');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // Pre-cache section elements and their corresponding nav menu items
  const sectionIds = ['hero', 'panchtatva', 'schedule', 'about', 'stats', 'events', 'venue', 'faq', 'contact'];
  const sections = sectionIds.map(id => ({
    id,
    el: document.getElementById(id),
    navItem: document.querySelector(`.nav-menu a[href*="#${id}"]`)
  })).filter(item => item.el);

  let isNavbarScrolled = false;
  let activeSectionId = null;
  let scrollTicking = false;

  function onScrollFrame() {
    const scrollY = window.pageYOffset || window.scrollY || 0;

    // 1. Efficient navbar background transition (only mutates DOM when threshold crossed)
    const shouldScrolled = scrollY > 40;
    if (shouldScrolled !== isNavbarScrolled) {
      isNavbarScrolled = shouldScrolled;
      if (isNavbarScrolled) {
        navbar.style.background = 'rgba(6, 8, 20, 0.92)';
        navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.6)';
      } else {
        navbar.style.background = 'rgba(6, 8, 20, 0.4)';
        navbar.style.boxShadow = 'none';
      }
    }

    // 2. Efficient active section detection (only mutates classes when active section changes)
    const activeScrollY = scrollY + 180;
    let currentId = null;

    for (let i = 0; i < sections.length; i++) {
      const top = sections[i].el.offsetTop;
      const height = sections[i].el.offsetHeight;
      if (activeScrollY >= top && activeScrollY < top + height) {
        currentId = sections[i].id;
        break;
      }
    }

    if (currentId && currentId !== activeSectionId) {
      activeSectionId = currentId;
      sections.forEach(item => {
        if (item.navItem) {
          item.navItem.classList.toggle('active', item.id === currentId);
        }
      });
    }

    scrollTicking = false;
  }

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(onScrollFrame);
    }
  }, { passive: true });

  // Initial execution to align state with initial position
  onScrollFrame();
}

/* =========================================================================
   1B. PANCHTATVA CARD INTERACTIONS (3D MODAL TRIGGER)
   ========================================================================= */
function initPanchtatvaCards() {
  const cards = document.querySelectorAll('.panchtatva-card');
  cards.forEach(card => {
    card.addEventListener('click', () => {
      const elementKey = card.getAttribute('data-element');
      if (elementKey && window.element3dModalViewer) {
        window.element3dModalViewer.open(elementKey);
      }
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const elementKey = card.getAttribute('data-element');
        if (elementKey && window.element3dModalViewer) {
          window.element3dModalViewer.open(elementKey);
        }
      }
    });
  });
}

/* =========================================================================
   2. STATISTICS SECTION COUNT-UP ANIMATION
   ========================================================================= */
function initStatsCountUp() {
  const statTiles = document.querySelectorAll('.stat-dot-tile');
  if (!statTiles.length) return;

  let hasAnimated = false;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasAnimated) {
        hasAnimated = true;
        statTiles.forEach(tile => {
          const valEl = tile.querySelector('.tile-value');
          if (!valEl) return;
          const target = parseInt(valEl.getAttribute('data-target') || '0', 10);
          const prefix = valEl.getAttribute('data-prefix') || '';
          const suffix = valEl.getAttribute('data-suffix') || '';
          const duration = 1600;
          const startTime = performance.now();

          function updateVal(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const ease = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(ease * target);
            valEl.textContent = `${prefix}${current.toLocaleString('en-IN')}${suffix}`;

            if (progress < 1) {
              requestAnimationFrame(updateVal);
            } else {
              valEl.textContent = `${prefix}${target.toLocaleString('en-IN')}${suffix}`;
            }
          }
          requestAnimationFrame(updateVal);
        });
      }
    });
  }, { threshold: 0.25 });

  const statsSection = document.getElementById('stats');
  if (statsSection) {
    observer.observe(statsSection);
  }
}

/* =========================================================================
   3. EVENTS GRID RENDERING (The Main Highlight of GANITH 2026)
   - Clean responsive grid (3 cols desktop, 2 cols tablet, 1 col mobile)
   - High-resolution, direct-representation imagery (1376x768)
   - Structured metadata groups: Time, Venue, Prize, Reg Fee, Payment Status, Participation
   - Dual buttons: "View Details" and "Register"
   - 3D Hover Tilt card effect with specular reflection
   ========================================================================= */
function renderPrizeMarkup(evt) {
  if (!evt.prizeTiers || !evt.prizeTiers.length) {
    return evt.prize;
  }
  const chips = evt.prizeTiers.map((tier) => `
    <span class="prize-tier-chip">
      <span class="prize-upto-label">${tier.rank ? `${tier.rank} • UPTO` : 'UPTO'}</span>
      <span class="prize-amount-val">${tier.amount}</span>
    </span>
  `).join('');
  return `<span class="prize-tiers-row">${chips}</span>`;
}

function initEventsGrid() {
  const grid = document.getElementById('eventsGrid');
  const events = window.GANITH_EVENTS || [];
  if (!grid || !events.length) return;

  grid.innerHTML = '';

  events.forEach((evt) => {
    const card = document.createElement('article');
    card.className = 'event-card-container';
    card.setAttribute('data-event-id', evt.id);
    card.setAttribute('data-event-key', evt.key);
    card.setAttribute('data-focus', evt.primaryElement || 'akash');

    // Payment status badge class
    const isFree = evt.paymentStatus === 'FREE';
    const statusClass = isFree ? 'badge-free' : 'badge-paid';

    card.innerHTML = `
      <div class="card-specular-shine" aria-hidden="true"></div>
      
      <!-- Event Image Banner -->
      <div class="event-image-banner">
        <img src="${evt.image}" alt="${evt.title}" class="event-hero-img" loading="lazy">
        <div class="event-day-pill">${evt.day}</div>
        <div class="event-status-pill ${statusClass}">${evt.paymentStatus}</div>
      </div>

      <!-- Event Identity & Details -->
      <div class="event-card-body">
        <div class="event-category-tag">${evt.category}</div>
        <h3 class="event-card-name">${evt.title}</h3>
        <p class="event-card-summary">${evt.description}</p>

        <!-- Separated Metadata Groups -->
        <div class="event-meta-grid">
          <div class="meta-cell">
            <span class="meta-icon">⏰</span>
            <div class="meta-info">
              <span class="meta-title">Time</span>
              <span class="meta-data">${evt.time}</span>
            </div>
          </div>

          <div class="meta-cell">
            <span class="meta-icon">🎟️</span>
            <div class="meta-info">
              <span class="meta-title">Entry Fee</span>
              <span class="meta-data">${evt.fee}</span>
            </div>
          </div>

          <div class="meta-cell full-span">
            <span class="meta-icon">📍</span>
            <div class="meta-info">
              <span class="meta-title">Venue</span>
              <span class="meta-data">${evt.venue}</span>
            </div>
          </div>

          <div class="meta-cell full-span">
            <span class="meta-icon">🏆</span>
            <div class="meta-info">
              <span class="meta-title">Prize</span>
              <span class="meta-data gold">${renderPrizeMarkup(evt)}</span>
            </div>
          </div>

          <div class="meta-cell">
            <span class="meta-icon">👥</span>
            <div class="meta-info">
              <span class="meta-title">Team</span>
              <span class="meta-data">${evt.teamSize || evt.participation}</span>
            </div>
          </div>

          <div class="meta-cell">
            <span class="meta-icon">💳</span>
            <div class="meta-info">
              <span class="meta-title">Status</span>
              <span class="meta-data status ${statusClass}">${evt.paymentStatus}</span>
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="event-card-cta-row">
          <button class="btn-card-view-details" data-event-id="${evt.id}">
            <span>View Details</span>
            <span class="arrow">→</span>
          </button>
          <button class="btn-card-register-now" data-event-key="${evt.key}" data-event-title="${evt.title}">
            <span>Register</span>
            <span class="arrow">↗</span>
          </button>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });

  attachEventCardListeners();
  window.dispatchEvent(new CustomEvent('ganith:events-rendered'));
}

function attachEventCardListeners() {
  // View Details Buttons (Open Modal)
  document.querySelectorAll('.btn-card-view-details').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const eventId = e.currentTarget.getAttribute('data-event-id');
      if (eventId) openEventModal(eventId);
    });
  });

  // Direct Event Register Buttons (Open Google Form in New Tab)
  document.querySelectorAll('.btn-card-register-now').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const eventKey = e.currentTarget.getAttribute('data-event-key');
      const eventTitle = e.currentTarget.getAttribute('data-event-title');
      handleGoogleFormRegistration(eventKey, eventTitle);
    });
  });
}

/* =========================================================================
   4. SCHEDULE SECTION: REAL HORIZONTAL SCROLL TIMELINE TRACK
   - overflow-x: auto with native scrollBy on arrow buttons
   - Dynamic disabled/opacity states for arrows at boundaries
   - Mouse drag-to-scroll, trackpad horizontal wheel, and mobile touch swipe
   - Sufficient card width (does not compress into one viewport)
   ========================================================================= */
function initScheduleTimeline() {
  const btnDay1 = document.getElementById('btnDay1');
  const btnDay2 = document.getElementById('btnDay2');
  const timelineList = document.getElementById('timelineList');
  const connectorDots = document.getElementById('timelineConnectorDots');
  const prevBtn = document.getElementById('trackPrevBtn');
  const nextBtn = document.getElementById('trackNextBtn');
  const dotsBar = document.getElementById('trackDotsBar');
  const schedule = window.GANITH_SCHEDULE || {};

  let currentDay = 'day1';

  const iconMap = {
    'Inauguration & Orientation': '🏆',
    'National Mathematical Seminar': '📖',
    'Seminar on Capital Markets': '📈',
    'Networking & Squad Check-In': '👥',
    'Elementals Treasure Hunt': '🧭',
    'MathsSprint – Speed Blitz': '⚡',
    'MathSprint – Think or Sink': '⚡',
    'Chess – Grandmaster Arena': '♟️',
    'Chess Tournament': '♟️',
    'Escape the Matrix': '🌐',
    'Stumble Guys': '👑',
    'Spin & Win': '🎡'
  };

  function updateArrowStates() {
    if (!timelineList || !prevBtn || !nextBtn) return;
    const scrollLeft = timelineList.scrollLeft;
    const maxScroll = timelineList.scrollWidth - timelineList.clientWidth;

    // Prev Button
    if (scrollLeft <= 5) {
      prevBtn.classList.add('disabled');
      prevBtn.setAttribute('disabled', 'true');
    } else {
      prevBtn.classList.remove('disabled');
      prevBtn.removeAttribute('disabled');
    }

    // Next Button
    if (scrollLeft >= maxScroll - 5) {
      nextBtn.classList.add('disabled');
      nextBtn.setAttribute('disabled', 'true');
    } else {
      nextBtn.classList.remove('disabled');
      nextBtn.removeAttribute('disabled');
    }
  }

  function renderTimeline(dayKey) {
    currentDay = dayKey;
    if (!timelineList) return;

    timelineList.innerHTML = '';
    const items = schedule[dayKey] || [];

    // Render connector dots
    if (connectorDots) {
      connectorDots.innerHTML = '';
      connectorDots.style.gridTemplateColumns = `repeat(${items.length}, 1fr)`;
      items.forEach(() => {
        const dot = document.createElement('div');
        dot.className = 'timeline-connector-dot';
        connectorDots.appendChild(dot);
      });
    }

    // Render timeline nodes
    items.forEach((item) => {
      const node = document.createElement('div');
      node.className = 'schedule-item-node';
      if (item.id) {
        node.setAttribute('data-event-id', item.id);
      }

      const icon = iconMap[item.title] || '✨';

      node.innerHTML = `
        <div class="node-header">
          <div class="node-icon-circle">${icon}</div>
          <span class="node-time-badge">${item.time}</span>
        </div>
        <h4 class="node-title">${item.title}</h4>
        <div class="node-venue-row">📍 ${item.venue}</div>
        <p class="node-desc">${item.desc}</p>
        ${item.id ? `<button class="node-view-btn" data-event-id="${item.id}">View Details →</button>` : ''}
      `;

      if (item.id) {
        node.addEventListener('click', () => {
          openEventModal(item.id);
        });
      }



      timelineList.appendChild(node);
    });

    // Update pagination indicator dots at bottom
    if (dotsBar) {
      dotsBar.innerHTML = '';
      items.forEach((_, i) => {
        const dot = document.createElement('span');
        dot.className = `track-dot ${i === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => {
          const nodes = timelineList.querySelectorAll('.schedule-item-node');
          if (nodes[i]) {
            nodes[i].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
          }
        });
        dotsBar.appendChild(dot);
      });
    }

    // Reset scroll position to beginning and update arrows
    timelineList.scrollLeft = 0;
    setTimeout(updateArrowStates, 100);
  }

  // Initial render Day 1
  renderTimeline('day1');

  // Day toggle buttons
  if (btnDay1 && btnDay2) {
    btnDay1.addEventListener('click', () => {
      btnDay1.classList.add('active');
      btnDay2.classList.remove('active');
      renderTimeline('day1');
    });

    btnDay2.addEventListener('click', () => {
      btnDay2.classList.add('active');
      btnDay1.classList.remove('active');
      renderTimeline('day2');
    });
  }

  // Left / Right Arrow buttons for smooth track scrolling with scrollBy
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      timelineList.scrollBy({ left: -320, behavior: 'smooth' });
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      timelineList.scrollBy({ left: 320, behavior: 'smooth' });
    });
  }

  // Mouse Drag-To-Scroll Implementation
  if (timelineList) {
    let isDown = false;
    let startX = 0;
    let scrollStart = 0;

    timelineList.addEventListener('mousedown', (e) => {
      isDown = true;
      timelineList.classList.add('grabbing');
      startX = e.pageX - timelineList.offsetLeft;
      scrollStart = timelineList.scrollLeft;
    });

    window.addEventListener('mouseup', () => {
      if (isDown) {
        isDown = false;
        timelineList.classList.remove('grabbing');
      }
    });

    timelineList.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - timelineList.offsetLeft;
      const walk = (x - startX) * 1.5;
      timelineList.scrollLeft = scrollStart - walk;
    });

    // Horizontal wheel / trackpad scroll
    timelineList.addEventListener('wheel', (e) => {
      if (e.deltaY !== 0 && timelineList.scrollWidth > timelineList.clientWidth) {
        e.preventDefault();
        timelineList.scrollLeft += e.deltaY;
      }
    }, { passive: false });

    // Track scroll event to update arrow button states & pagination dot smoothly
    let timelineScrollTicking = false;
    timelineList.addEventListener('scroll', () => {
      if (!timelineScrollTicking) {
        timelineScrollTicking = true;
        requestAnimationFrame(() => {
          updateArrowStates();

          if (dotsBar) {
            const dots = dotsBar.querySelectorAll('.track-dot');
            const maxScroll = timelineList.scrollWidth - timelineList.clientWidth;
            if (maxScroll > 0) {
              const scrollRatio = timelineList.scrollLeft / maxScroll;
              const activeIdx = Math.round(scrollRatio * (dots.length - 1));
              dots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === activeIdx);
              });
            }
          }
          timelineScrollTicking = false;
        });
      }
    }, { passive: true });
  }
}

/* =========================================================================
   5. REGISTRATION ROUTING (Centralized Google Form Handler)
   - Uses centralized Google Form URL configured in config.js
   - Opens in new tab
   - Zero mentions of "Google Form" in public-facing UI
   ========================================================================= */
function handleGoogleFormRegistration(eventKey, eventTitle) {
  const url = window.GANITH_CONFIG.getRegistrationUrl(eventKey);

  if (url && url.length > 5) {
    showToast('Opening official registration in a new tab...', '📋');
    window.open(url, '_blank', 'noopener,noreferrer');
  } else {
    showToast(
      `Registration portal link for "${eventTitle || 'Event'}" is being prepared.`,
      'ℹ️'
    );
    console.info(`[GANITH 2026] Registration request for key: "${eventKey}". Configured in public/js/config.js.`);
  }
}

/* =========================================================================
   6. EVENT DETAIL MODAL DIALOG (Preserved & Enhanced)
   - Large, clear event image
   - Full description
   - Separated metadata (Time, Venue, Prize, Fee, Payment Status, Participation)
   - Detailed rules list
   - Direct Register button
   ========================================================================= */
let currentModalEventKey = null;

function initModal() {
  const backdrop = document.getElementById('eventModalBackdrop');
  const closeBtn = document.getElementById('modalCloseBtn');
  const dismissBtn = document.getElementById('modalDismissBtn');
  const registerBtn = document.getElementById('modalRegisterBtn');

  function closeModal() {
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (dismissBtn) dismissBtn.addEventListener('click', closeModal);
  
  if (backdrop) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop && backdrop.classList.contains('open')) {
      closeModal();
    }
  });

  if (registerBtn) {
    registerBtn.addEventListener('click', () => {
      if (currentModalEventKey) {
        handleGoogleFormRegistration(currentModalEventKey, document.getElementById('modalTitle').textContent);
      }
    });
  }
}

function openEventModal(eventId) {
  const backdrop = document.getElementById('eventModalBackdrop');
  const evt = (window.GANITH_EVENTS || []).find(e => e.id === eventId);
  if (!evt || !backdrop) return;

  currentModalEventKey = evt.key;

  const bannerImg = document.getElementById('modalBannerImg');
  if (bannerImg) bannerImg.src = evt.image;
  
  const catEl = document.getElementById('modalCategory');
  if (catEl) catEl.textContent = evt.category;
  
  const titleEl = document.getElementById('modalTitle');
  if (titleEl) titleEl.textContent = evt.title;
  
  const tagEl = document.getElementById('modalTagline');
  if (tagEl) tagEl.textContent = evt.tagline;

  const timeEl = document.getElementById('modalSpecTime');
  if (timeEl) timeEl.textContent = `${evt.day} • ${evt.time}`;
  
  const venueEl = document.getElementById('modalSpecVenue');
  if (venueEl) venueEl.textContent = evt.venue;
  
  const teamEl = document.getElementById('modalSpecTeam');
  if (teamEl) teamEl.textContent = evt.teamSize || evt.participation;
  
  const prizeEl = document.getElementById('modalSpecPrize');
  if (prizeEl) prizeEl.innerHTML = renderPrizeMarkup(evt);
  
  const feeEl = document.getElementById('modalSpecFee');
  if (feeEl) feeEl.textContent = `${evt.fee} (${evt.paymentStatus})`;
  
  const elemEl = document.getElementById('modalSpecElement');
  if (elemEl) elemEl.textContent = evt.elements.map(e => e.toUpperCase()).join(' & ');

  const descEl = document.getElementById('modalDesc');
  if (descEl) descEl.textContent = evt.description;

  const rulesList = document.getElementById('modalRulesList');
  if (rulesList) {
    rulesList.innerHTML = '';
    (evt.detailedRules || []).forEach(r => {
      const li = document.createElement('li');
      li.textContent = r;
      rulesList.appendChild(li);
    });
  }

  backdrop.classList.add('open');
  backdrop.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

/* =========================================================================
   7. TOAST NOTIFICATION UTILITY
   ========================================================================= */
let toastTimeout = null;
function showToast(message, icon = 'ℹ️') {
  const toast = document.getElementById('toastNotice');
  const toastMsg = document.getElementById('toastMessage');
  const toastIco = document.getElementById('toastIcon');

  if (!toast) return;

  toastMsg.textContent = message;
  toastIco.textContent = icon;
  toast.classList.add('show');

  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}

/* =========================================================================
   8. GSAP SCROLLTRIGGER CONTENT REVEALS
   ========================================================================= */
function initScrollAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // Staggered reveal for stats tiles
  gsap.from('.stat-dot-tile', {
    scrollTrigger: {
      trigger: '#stats',
      start: 'top 80%'
    },
    y: 30,
    opacity: 0,
    stagger: 0.12,
    duration: 0.7,
    ease: 'power3.out'
  });

  // Staggered reveal for event cards
  gsap.from('.event-card-container', {
    scrollTrigger: {
      trigger: '#eventsGrid',
      start: 'top 85%'
    },
    y: 35,
    opacity: 0,
    stagger: 0.1,
    duration: 0.65,
    ease: 'power3.out'
  });
}


/* =========================================================================
   9. FREQUENTLY ASKED QUESTIONS (FAQ) ACCORDION & REAL-TIME SEARCH
   ========================================================================= */
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  const searchInput = document.getElementById('faqSearchInput');
  const searchClear = document.getElementById('faqSearchClear');
  const countBadge = document.getElementById('faqCountBadge');

  if (!faqItems.length) return;

  // Accordion Toggle
  faqItems.forEach(item => {
    const header = item.querySelector('.faq-accordion-header');
    const body = item.querySelector('.faq-accordion-body');
    const rotator = item.querySelector('.faq-icon-rotator');

    if (!header || !body) return;

    header.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');

      // Close all other accordions smoothly for clean single-view
      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
          const otherHeader = otherItem.querySelector('.faq-accordion-header');
          const otherBody = otherItem.querySelector('.faq-accordion-body');
          const otherRot = otherItem.querySelector('.faq-icon-rotator');
          if (otherHeader) otherHeader.setAttribute('aria-expanded', 'false');
          if (otherBody) otherBody.style.maxHeight = null;
          if (otherRot) otherRot.textContent = '+';
        }
      });

      // Toggle current accordion
      if (isOpen) {
        item.classList.remove('active');
        header.setAttribute('aria-expanded', 'false');
        body.style.maxHeight = null;
        if (rotator) rotator.textContent = '+';
      } else {
        item.classList.add('active');
        header.setAttribute('aria-expanded', 'true');
        body.style.maxHeight = body.scrollHeight + 'px';
        if (rotator) rotator.textContent = '−';
      }
    });
  });

  // Real-time Search & Filter
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const query = searchInput.value.toLowerCase().trim();
      let visibleCount = 0;

      faqItems.forEach(item => {
        const keywords = (item.getAttribute('data-keywords') || '').toLowerCase();
        const text = item.textContent.toLowerCase();

        if (!query || keywords.includes(query) || text.includes(query)) {
          item.style.display = '';
          visibleCount++;
        } else {
          item.style.display = 'none';
          // Close if hidden
          item.classList.remove('active');
          const header = item.querySelector('.faq-accordion-header');
          const body = item.querySelector('.faq-accordion-body');
          const rotator = item.querySelector('.faq-icon-rotator');
          if (header) header.setAttribute('aria-expanded', 'false');
          if (body) body.style.maxHeight = null;
          if (rotator) rotator.textContent = '+';
        }
      });

      // Update count badge
      if (countBadge) {
        countBadge.textContent = query
          ? `Showing ${visibleCount} of ${faqItems.length} questions`
          : `Showing ${faqItems.length} of ${faqItems.length} questions`;
      }

      // Toggle clear button
      if (searchClear) {
        searchClear.style.display = query ? 'block' : 'none';
      }
    });

    // Clear search
    if (searchClear) {
      searchClear.addEventListener('click', () => {
        searchInput.value = '';
        searchInput.dispatchEvent(new Event('input'));
        searchInput.focus();
      });
    }
  }
}
