(() => {
  'use strict';

  // Scroll Progress Line, Header Shadow & Active Nav Scroll-Spy
  const scrollLine = document.getElementById('scrollLine');
  const header = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav a[data-nav]');
  const sections = ['expertise', 'showcase', 'platform', 'principles', 'ventures', 'uniforms']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function onScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 16);

    if (scrollLine) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      scrollLine.style.width = h > 0 ? `${Math.min(100, (y / h) * 100)}%` : '0%';
    }

    let current = '';
    sections.forEach((sec) => {
      if (y >= sec.offsetTop - 220) current = sec.id;
    });
    navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === current));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile Menu
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Interactive Hero 3D Tilt & Cursor Glow
  const heroCard = document.getElementById('heroCard');
  const heroGlow = document.getElementById('heroGlow');
  if (heroCard && window.matchMedia('(pointer: fine)').matches) {
    heroCard.addEventListener('mousemove', (e) => {
      const rect = heroCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = ((y / rect.height) - 0.5) * -6;
      const ry = ((x / rect.width) - 0.5) * 6;
      heroCard.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      if (heroGlow) {
        heroGlow.style.left = `${x}px`;
        heroGlow.style.top = `${y}px`;
      }
    });
    heroCard.addEventListener('mouseleave', () => {
      heroCard.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
    });
  }

  // Smooth Count-Up Metrics on View
  function animateCount(el) {
    const target = parseFloat(el.dataset.count || '0');
    const suffix = el.dataset.suffix || '';
    const isFloat = String(target).includes('.');
    const duration = 1100;
    const start = performance.now();

    function step(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = target * eased;
      el.textContent = `${isFloat ? val.toFixed(1) : Math.round(val)}${suffix}`;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const countEls = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window) {
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            countObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    countEls.forEach((el) => countObserver.observe(el));
  } else {
    countEls.forEach(animateCount);
  }

  // Smooth Editorial Accordion
  const rows = document.querySelectorAll('.list-row');
  rows.forEach((row) => {
    const trigger = row.querySelector('.row-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const isOpen = row.classList.contains('active');
      rows.forEach((r) => {
        r.classList.remove('active');
        const btn = r.querySelector('.row-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        row.classList.add('active');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Interactive Llyoid LL Sculpture (Illuminates by Architectural Pillar)
  const pillarDetails = {
    e: {
      tag: '01 — ENGINEERING EXCELLENCE',
      text: 'The tall primary spine represents software, SaaS, cloud architecture, cybersecurity, and networking built to endure.'
    },
    i: {
      tag: '02 — APPLIED INTELLIGENCE',
      text: 'The parallel stepped spire represents artificial intelligence, machine learning, data analytics, business intelligence, and R&D.'
    },
    c: {
      tag: '03 — CONNECTED OPERATIONS',
      text: 'The copper pivot prism links fleet management, GPS telematics, IoT hardware, and enterprise systems integration.'
    },
    v: {
      tag: '04 — COMMERCIAL ADVANCEMENT',
      text: 'The sweeping copper foundation drives digital platforms, IP licensing, executive training, strategic partnerships, and joint ventures.'
    }
  };

  const llyoidSculpture = document.getElementById('llyoidSculpture');
  const sculptureTag = document.getElementById('sculptureTag');
  const sculptureText = document.getElementById('sculptureText');
  const pRows = document.querySelectorAll('#principleRows .p-row');

  function activatePillar(key) {
    const info = pillarDetails[key];
    if (!info) return;
    if (llyoidSculpture) llyoidSculpture.dataset.active = key;
    if (sculptureTag) sculptureTag.textContent = info.tag;
    if (sculptureText) sculptureText.textContent = info.text;
    pRows.forEach((r) => r.classList.toggle('active', r.dataset.pillar === key));
  }

  pRows.forEach((row) => {
    row.addEventListener('click', () => activatePillar(row.dataset.pillar));
    row.addEventListener('mouseenter', () => activatePillar(row.dataset.pillar));
  });

  // Choreographed Scroll Reveal
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  // Uniform Lookbook Lightbox Modal
  const uniformModal = document.getElementById('uniformModal');
  const modalClose = document.getElementById('modalClose');
  const modalImg = document.getElementById('modalImg');
  const modalRole = document.getElementById('modalRole');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalSpec = document.getElementById('modalSpec');
  const uniformCards = document.querySelectorAll('.uniform-card');

  function openUniformModal(card) {
    if (!uniformModal) return;
    if (modalImg) {
      modalImg.src = card.dataset.img || '';
      modalImg.alt = card.dataset.title || 'Llyoid Solutions Uniform';
    }
    if (modalRole) modalRole.textContent = card.dataset.role || '';
    if (modalTitle) modalTitle.textContent = card.dataset.title || '';
    if (modalDesc) modalDesc.textContent = card.dataset.desc || '';
    if (modalSpec) modalSpec.textContent = card.dataset.spec || '';

    uniformModal.hidden = false;
    requestAnimationFrame(() => uniformModal.classList.add('is-open'));
  }

  function closeUniformModal() {
    if (!uniformModal || uniformModal.hidden) return;
    uniformModal.classList.remove('is-open');
    setTimeout(() => {
      uniformModal.hidden = true;
    }, 260);
  }

  uniformCards.forEach((card) => {
    card.addEventListener('click', () => openUniformModal(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openUniformModal(card);
      }
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeUniformModal);
  if (uniformModal) {
    uniformModal.addEventListener('click', (e) => {
      if (e.target === uniformModal) closeUniformModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeUniformModal();
  });

  // Contact Form
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');

  if (form && status) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      const topic = form.topic.value;

      if (!name || !email || !email.includes('@') || !message) {
        status.textContent = 'Please complete your name, a valid email address, and your message.';
        status.className = 'form-status error';
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }
      status.textContent = '';

      try {
        const res = await fetch('https://formsubmit.co/ajax/nyahunixllyoid@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            name,
            email,
            topic,
            message,
            _subject: `New Inquiry (${topic}) — Llyoid Solutions Website`,
            _template: 'table'
          })
        });

        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const refId = `LLY-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
        status.textContent = `Sent (${refId}). Thank you, ${name} — your inquiry has been delivered to nyahunixllyoid@gmail.com.`;
        status.className = 'form-status success';
        form.reset();
      } catch (_) {
        const waBody = encodeURIComponent(
          `Hello Llyoid Solutions,\nName: ${name}\nEmail: ${email}\nTopic: ${topic}\nMessage: ${message}`
        );
        const mailBody = encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`
        );
        status.innerHTML = `Could not reach the mail relay automatically. Send instantly via <a href="https://wa.me/263779574088?text=${waBody}" target="_blank" rel="noopener noreferrer">WhatsApp (0779 574 088)</a> or <a href="mailto:nyahunixllyoid@gmail.com?subject=${encodeURIComponent(`Inquiry: ${topic}`)}&body=${mailBody}">your email app</a>.`;
        status.className = 'form-status error';
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Inquiry';
        }
      }
    });
  }

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
