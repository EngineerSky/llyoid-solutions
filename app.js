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

  // ========================================================================
  // Live 3D Visual Reality & Spatial Telemetry Canvas Engines (Zero-Bloat)
  // ========================================================================
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function createViewportLoop(canvas, onRender) {
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let visible = false;
    let rafId = 0;
    let pointer = { x: 0.5, y: 0.5, active: false };

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const parent = canvas.parentElement;
    if (parent && window.matchMedia('(pointer: fine)').matches) {
      parent.addEventListener('mousemove', (e) => {
        const rect = parent.getBoundingClientRect();
        pointer.x = (e.clientX - rect.left) / Math.max(1, rect.width);
        pointer.y = (e.clientY - rect.top) / Math.max(1, rect.height);
        pointer.active = true;
      });
      parent.addEventListener('mouseleave', () => {
        pointer.active = false;
      });
    }

    function tick(now) {
      if (!visible) return;
      onRender(ctx, width, height, now * 0.001, pointer);
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            visible = entry.isIntersecting;
            if (visible) {
              resize();
              cancelAnimationFrame(rafId);
              rafId = requestAnimationFrame(tick);
            } else {
              cancelAnimationFrame(rafId);
            }
          });
        },
        { threshold: 0.05 }
      );
      obs.observe(canvas);
    } else {
      visible = true;
      rafId = requestAnimationFrame(tick);
    }
  }

  // 1. Hero 3D Orbital Spatial Sphere & AR Telemetry Ticker
  const heroSpatialCanvas = document.getElementById('heroSpatialCanvas');
  if (heroSpatialCanvas) {
    const rings = 5;
    const ptsPerRing = 12;
    const spherePts = [];
    for (let r = 1; r <= rings; r++) {
      const lat = (r / (rings + 1)) * Math.PI - Math.PI / 2;
      for (let i = 0; i < ptsPerRing; i++) {
        const lon = (i / ptsPerRing) * Math.PI * 2;
        spherePts.push({
          x: Math.cos(lat) * Math.cos(lon),
          y: Math.sin(lat),
          z: Math.cos(lat) * Math.sin(lon),
          accent: (r + i) % 5 === 0
        });
      }
    }

    createViewportLoop(heroSpatialCanvas, (ctx, w, h, t, pointer) => {
      ctx.clearRect(0, 0, w, h);
      const cx = w * 0.52 + (pointer.active ? (pointer.x - 0.5) * 24 : 0);
      const cy = h * 0.44 + (pointer.active ? (pointer.y - 0.5) * 18 : 0);
      const radius = Math.min(w, h) * 0.34;
      const rotY = t * 0.28 + (pointer.active ? (pointer.x - 0.5) * 0.8 : 0);
      const rotX = 0.28 + (pointer.active ? (pointer.y - 0.5) * 0.45 : Math.sin(t * 0.35) * 0.12);
      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

      // Subtle outer orbital rings
      ctx.save();
      ctx.strokeStyle = 'rgba(224, 122, 79, 0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy, radius * 1.18, radius * 0.42, -0.22 + Math.sin(t * 0.25) * 0.05, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.2)';
      ctx.beginPath();
      ctx.ellipse(cx, cy, radius * 1.05, radius * 0.34, 0.45 - Math.cos(t * 0.22) * 0.05, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const projected = spherePts.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;
        const scale = 2.6 / (2.6 - z2);
        return {
          sx: cx + x1 * radius * scale,
          sy: cy + y2 * radius * scale,
          z: z2,
          scale,
          accent: p.accent
        };
      });

      // Spatial mesh connections
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        if (a.z < -0.35) continue;
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          if (b.z < -0.35) continue;
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const dist = Math.hypot(dx, dy);
          if (dist < radius * 0.56) {
            const alpha = (1 - dist / (radius * 0.56)) * 0.24 * ((a.z + b.z + 2) * 0.35);
            ctx.strokeStyle = a.accent ? `rgba(224, 122, 79, ${alpha.toFixed(3)})` : `rgba(238, 243, 240, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      // Glowing 3D nodes
      projected.forEach((p) => {
        if (p.z < -0.45) return;
        const alpha = Math.min(1, (p.z + 0.8) * 0.65);
        const r = (p.accent ? 2.6 : 1.7) * p.scale;
        ctx.fillStyle = p.accent ? `rgba(224, 122, 79, ${alpha.toFixed(2)})` : `rgba(16, 185, 129, ${(alpha * 0.85).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fill();
      });
    });
  }

  // Cycling AR Live Telemetry Ticker in Hero
  const heroLiveTicker = document.getElementById('heroLiveTicker');
  if (heroLiveTicker) {
    const messages = [
      'SPATIAL CORE · AI & TELEMATICS LIVE',
      'ZIMBABWE CLOUD · 99.9% UPTIME SLA',
      'FLEET GPS · HARARE ↔ BULAWAYO ACTIVE',
      'TENGA & TUMA · LIVE DISPATCH ENGINE'
    ];
    let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % messages.length;
      heroLiveTicker.style.opacity = '0';
      setTimeout(() => {
        heroLiveTicker.textContent = messages[idx];
        heroLiveTicker.style.opacity = '1';
      }, 260);
    }, 3800);
  }

  // 2. Live 3D Neural Network Simulation (AI, BI & Automation Showcase)
  const aiNeuralCanvas = document.getElementById('aiNeuralCanvas');
  if (aiNeuralCanvas) {
    const layers = [4, 6, 6, 4];
    const nodes = [];
    layers.forEach((count, lIdx) => {
      for (let i = 0; i < count; i++) {
        nodes.push({
          layer: lIdx,
          nx: (lIdx / (layers.length - 1)) * 2 - 1,
          ny: count === 1 ? 0 : (i / (count - 1)) * 2 - 1,
          nz: Math.sin(lIdx * 1.4 + i * 1.1) * 0.45,
          phase: lIdx * 0.9 + i * 0.7
        });
      }
    });

    const edges = [];
    nodes.forEach((a, i) => {
      nodes.forEach((b, j) => {
        if (b.layer === a.layer + 1 && ((i + j) % 2 === 0 || Math.abs(a.ny - b.ny) < 0.75)) {
          edges.push({ a: i, b: j, speed: 0.35 + ((i * 7 + j * 3) % 5) * 0.11, offset: (i * 0.23 + j * 0.17) % 1 });
        }
      });
    });

    createViewportLoop(aiNeuralCanvas, (ctx, w, h, t, pointer) => {
      ctx.clearRect(0, 0, w, h);
      const cx = w * 0.5;
      const cy = h * 0.52;
      const yaw = Math.sin(t * 0.42) * 0.28 + (pointer.active ? (pointer.x - 0.5) * 0.45 : 0);
      const pitch = Math.cos(t * 0.35) * 0.12 + (pointer.active ? (pointer.y - 0.5) * 0.3 : 0);
      const cosY = Math.cos(yaw), sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch), sinP = Math.sin(pitch);

      const proj = nodes.map((n) => {
        const x = n.nx * 0.85;
        const y = n.ny * 0.52;
        const z = n.nz + Math.sin(t * 1.2 + n.phase) * 0.08;
        const x1 = x * cosY - z * sinY;
        const z1 = z * cosY + x * sinY;
        const y2 = y * cosP - z1 * sinP;
        const z2 = z1 * cosP + y * sinP;
        const persp = 2.4 / (2.4 - z2);
        return {
          sx: cx + x1 * w * 0.38 * persp,
          sy: cy + y2 * h * 0.46 * persp,
          z: z2,
          persp,
          phase: n.phase
        };
      });

      // Synaptic links + traveling data packets
      edges.forEach((e) => {
        const pa = proj[e.a];
        const pb = proj[e.b];
        ctx.strokeStyle = 'rgba(238, 243, 240, 0.18)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        ctx.stroke();

        const prog = (t * e.speed + e.offset) % 1;
        const px = pa.sx + (pb.sx - pa.sx) * prog;
        const py = pa.sy + (pb.sy - pa.sy) * prog;
        ctx.fillStyle = prog > 0.5 ? 'rgba(224, 122, 79, 0.92)' : 'rgba(16, 185, 129, 0.92)';
        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fill();
      });

      // 3D Neural Nodes
      proj.forEach((p) => {
        const pulse = 0.75 + Math.sin(t * 2.4 + p.phase) * 0.25;
        const r = 4.2 * p.persp;
        ctx.fillStyle = `rgba(224, 122, 79, ${(0.22 * pulse).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r * 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r * 0.72, 0, Math.PI * 2);
        ctx.fill();
      });
    });

    const aiLatency = document.getElementById('aiLatency');
    if (aiLatency) {
      setInterval(() => {
        const ms = 9 + Math.floor(Math.random() * 5);
        const acc = (99.2 + Math.random() * 0.6).toFixed(1);
        aiLatency.textContent = `${ms}ms · ${acc}%`;
      }, 2600);
    }
  }

  // 3. Zimbabwe Live GPS Fleet Corridor & Radar Telemetry Simulation
  const fleetRadarCanvas = document.getElementById('fleetRadarCanvas');
  if (fleetRadarCanvas) {
    const hubs = [
      { code: 'HRE', x: 0.56, y: 0.34 }, // Harare
      { code: 'BYO', x: 0.30, y: 0.64 }, // Bulawayo
      { code: 'MTR', x: 0.78, y: 0.48 }, // Mutare
      { code: 'GWR', x: 0.44, y: 0.52 }, // Gweru
      { code: 'BBR', x: 0.54, y: 0.80 }  // Beitbridge
    ];
    const corridors = [
      [0, 3], [3, 1], [0, 2], [3, 4], [1, 4], [0, 4]
    ];
    const units = corridors.map((c, idx) => ({
      from: c[0],
      to: c[1],
      speed: 0.14 + (idx % 3) * 0.045,
      offset: idx * 0.19
    }));

    createViewportLoop(fleetRadarCanvas, (ctx, w, h, t) => {
      ctx.clearRect(0, 0, w, h);
      const rcx = w * 0.52;
      const rcy = h * 0.54;
      const maxR = Math.min(w, h) * 0.44;

      // Concentric radar rings
      for (let i = 1; i <= 3; i++) {
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.16)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(rcx, rcy, (maxR / 3) * i, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Sweeping radar beam
      const sweep = t * 0.85;
      ctx.save();
      ctx.translate(rcx, rcy);
      ctx.rotate(sweep);
      const grad = ctx.createLinearGradient(0, 0, maxR, 0);
      grad.addColorStop(0, 'rgba(16, 185, 129, 0.36)');
      grad.addColorStop(1, 'rgba(16, 185, 129, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, maxR, -0.26, 0.04);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Zimbabwe Corridor Routes
      corridors.forEach(([aIdx, bIdx]) => {
        const a = hubs[aIdx];
        const b = hubs[bIdx];
        ctx.strokeStyle = 'rgba(224, 122, 79, 0.38)';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 5]);
        ctx.beginPath();
        ctx.moveTo(a.x * w, a.y * h);
        ctx.lineTo(b.x * w, b.y * h);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Moving Live GPS Fleet Beacons
      units.forEach((u) => {
        const a = hubs[u.from];
        const b = hubs[u.to];
        const raw = (t * u.speed + u.offset) % 2;
        const p = raw <= 1 ? raw : 2 - raw;
        const ux = (a.x + (b.x - a.x) * p) * w;
        const uy = (a.y + (b.y - a.y) * p) * h;

        ctx.fillStyle = 'rgba(224, 122, 79, 0.28)';
        ctx.beginPath();
        ctx.arc(ux, uy, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#e07a4f';
        ctx.beginPath();
        ctx.arc(ux, uy, 3.2, 0, Math.PI * 2);
        ctx.fill();
      });

      // Zimbabwe Hub Markers & Labels
      ctx.font = '600 10px "JetBrains Mono", monospace';
      hubs.forEach((hub, i) => {
        const hx = hub.x * w;
        const hy = hub.y * h;
        const ringR = 5 + ((t * 14 + i * 4) % 10);
        ctx.strokeStyle = `rgba(16, 185, 129, ${(1 - (ringR - 5) / 10) * 0.55})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(hx, hy, ringR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.arc(hx, hy, 3.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
        ctx.fillText(hub.code, hx + 8, hy + 3);
      });
    });

    const fleetTelemetry = document.getElementById('fleetTelemetry');
    if (fleetTelemetry) {
      const states = ['HRE ↔ BYO · 48 UNITS', 'HRE ↔ MTR · 32 UNITS', 'BYO ↔ BBR · 29 UNITS', 'ZW GRID · 100% GPS LOCK'];
      let fIdx = 0;
      setInterval(() => {
        fIdx = (fIdx + 1) % states.length;
        fleetTelemetry.textContent = states[fIdx];
      }, 3400);
    }
  }
})();
