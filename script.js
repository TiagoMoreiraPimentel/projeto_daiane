// DP Engenharia - small interactions
(() => {
  const toggle = document.getElementById('menuToggle');
  const menu = document.getElementById('navMenu');
  const header = document.getElementById('header');
  const year = document.getElementById('year');

  // Year
  if (year) year.textContent = new Date().getFullYear();

  // Mobile menu
  if (toggle && menu) {
    const closeMenu = () => {
      toggle.classList.remove('active');
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    };

    const openMenu = () => {
      toggle.classList.add('active');
      menu.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.classList.add('menu-open');
    };

    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.contains('open');
      if (isOpen) closeMenu();
      else openMenu();
    });

    // Close when clicking a nav link
    menu.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('open')) {
        closeMenu();
        toggle.focus();
      }
    });

    // Reset on resize to desktop
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (window.innerWidth > 760) {
          closeMenu();
        }
      }, 100);
    });
  }

  // Header shadow on scroll
  const onScroll = () => {
    if (!header) return;
    if (window.scrollY > 10) {
      header.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)';
    } else {
      header.style.boxShadow = 'none';
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile: services become a tap-to-expand list. Without JS every card stays open.
  const mobile = window.matchMedia('(max-width: 760px)');
  const serviceCards = document.querySelectorAll('.service-card');

  const setupServices = () => {
    serviceCards.forEach((card, i) => {
      const title = card.querySelector('h3');
      const button = title.querySelector('.service-toggle');
      if (mobile.matches && !button) {
        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'service-toggle';
        toggleBtn.append(...title.childNodes);
        title.append(toggleBtn);
        const setOpen = (open) => {
          card.classList.toggle('is-collapsed', !open);
          toggleBtn.setAttribute('aria-expanded', String(open));
        };
        toggleBtn.addEventListener('click', () => {
          setOpen(card.classList.contains('is-collapsed'));
        });
        setOpen(i === 0); // first one open, to show there is more inside
      } else if (!mobile.matches && button) {
        title.replaceChildren(...button.childNodes);
        card.classList.remove('is-collapsed');
      }
    });
  };
  setupServices();
  mobile.addEventListener('change', setupServices);

  // Mobile: the floating WhatsApp button hides while scrolling down and wherever
  // the page already shows contact buttons (hero and contact section).
  const waFloat = document.querySelector('.wa-float');
  const contact = document.getElementById('contato');
  const heroActions = document.querySelector('.hero-actions');
  let lastY = window.scrollY;
  let scrollingDown = false;
  const updateWaFloat = () => {
    if (!waFloat) return;
    const y = window.scrollY;
    if (Math.abs(y - lastY) > 6) {
      scrollingDown = y > lastY;
      lastY = y;
    }
    const inHero = heroActions && heroActions.getBoundingClientRect().bottom > 0;
    const inContact = contact && contact.getBoundingClientRect().top < window.innerHeight * 0.8;
    waFloat.classList.toggle('is-hidden', Boolean(scrollingDown || inHero || inContact));
  };
  window.addEventListener('scroll', updateWaFloat, { passive: true });
  updateWaFloat();

  // Smooth-scroll fallback for browsers without native smooth behavior on all anchors
  // (CSS scroll-behavior handles most cases; this ensures offset works consistently)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const headerH = header ? header.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH - 10;
      window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
      // Update hash without jump
      history.pushState(null, '', targetId);
    });
  });
})();
