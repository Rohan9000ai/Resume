/* ==========================================================================
   Rohan Ud Din — Résumé Site — Dark Tech Edition
   Interactions: nav state, scroll progress, particle network, cursor glow,
   parallax orbs, typewriter terminal, magnetic buttons, reveal-on-scroll.
   ========================================================================== */
(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isCoarsePointer = window.matchMedia('(hover: none)').matches;

  var nav = document.getElementById('mainNav');
  var scrollProgress = document.getElementById('scrollProgress');
  var backToTop = document.getElementById('backToTop');
  var navLinks = document.querySelectorAll('[data-nav]');
  var sections = document.querySelectorAll('main section[id], header#top');
  var yearEl = document.getElementById('year');
  var bsCollapseEl = document.getElementById('navMenu');
  var orbs = document.querySelectorAll('.orb');

  /* Footer year */
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------
     Scroll-driven UI: navbar background, progress bar, active nav link
     ------------------------------------------------------------------ */
  function onScroll() {
    var scrollY = window.scrollY || window.pageYOffset;

    if (nav) {
      if (scrollY > 40) {
        nav.classList.add('is-scrolled');
      } else {
        nav.classList.remove('is-scrolled');
      }
    }

    if (scrollProgress) {
      var doc = document.documentElement;
      var scrollTotal = (doc.scrollHeight - doc.clientHeight);
      var pct = scrollTotal > 0 ? (scrollY / scrollTotal) * 100 : 0;
      scrollProgress.style.width = pct + '%';
    }

    if (backToTop) {
      backToTop.style.opacity = scrollY > 500 ? '1' : '0';
      backToTop.style.pointerEvents = scrollY > 500 ? 'auto' : 'none';
    }

    updateActiveNav();
    parallaxOrbs(scrollY);
  }

  function updateActiveNav() {
    var scrollPos = (window.scrollY || window.pageYOffset) + 140;
    var currentId = null;

    sections.forEach(function (section) {
      if (section.offsetTop <= scrollPos) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      var targetId = link.getAttribute('href').replace('#', '');
      if (targetId === currentId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (bsCollapseEl && bsCollapseEl.classList.contains('show') && window.bootstrap) {
        var collapseInstance = window.bootstrap.Collapse.getOrCreateInstance(bsCollapseEl);
        collapseInstance.hide();
      }
    });
  });

  if (backToTop) {
    backToTop.style.opacity = '0';
    backToTop.style.pointerEvents = 'none';
    backToTop.style.transition = 'opacity 240ms ease, transform 200ms ease';
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------
     Parallax orbs — move at different speeds as the page scrolls
     ------------------------------------------------------------------ */
  function parallaxOrbs(scrollY) {
    if (prefersReducedMotion || !orbs.length) return;
    orbs.forEach(function (orb) {
      var speed = parseFloat(orb.getAttribute('data-speed')) || 0.15;
      var offset = scrollY * speed;
      orb.style.transform = 'translate3d(0, ' + offset + 'px, 0)';
    });
  }

  /* ------------------------------------------------------------------
     Cursor spotlight glow — follows the pointer across the page
     ------------------------------------------------------------------ */
  var cursorGlow = document.getElementById('cursorGlow');
  if (cursorGlow && !isCoarsePointer) {
    var glowX = window.innerWidth / 2;
    var glowY = window.innerHeight / 2;
    var targetX = glowX;
    var targetY = glowY;

    window.addEventListener('mousemove', function (e) {
      targetX = e.clientX;
      targetY = e.clientY;
    });

    function animateGlow() {
      glowX += (targetX - glowX) * 0.15;
      glowY += (targetY - glowY) * 0.15;
      cursorGlow.style.transform = 'translate(' + glowX + 'px, ' + glowY + 'px) translate(-50%, -50%)';
      requestAnimationFrame(animateGlow);
    }
    requestAnimationFrame(animateGlow);
  } else if (cursorGlow) {
    cursorGlow.style.display = 'none';
  }

  /* ------------------------------------------------------------------
     Magnetic buttons — subtle pull toward the cursor on hover
     ------------------------------------------------------------------ */
  var magneticEls = document.querySelectorAll('.magnetic');
  if (!isCoarsePointer && !prefersReducedMotion) {
    magneticEls.forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var rect = el.getBoundingClientRect();
        var relX = e.clientX - rect.left - rect.width / 2;
        var relY = e.clientY - rect.top - rect.height / 2;
        el.style.transform = 'translate(' + (relX * 0.18) + 'px, ' + (relY * 0.35) + 'px)';
      });
      el.addEventListener('mouseleave', function () {
        el.style.transform = 'translate(0, 0)';
      });
    });
  }

  /* ------------------------------------------------------------------
     Reveal-on-scroll using IntersectionObserver
     ------------------------------------------------------------------ */
  var revealEls = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window && revealEls.length) {
    document.documentElement.classList.add('reveal-armed');

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });

    window.setTimeout(function () {
      revealEls.forEach(function (el) {
        el.classList.add('in-view');
      });
    }, 4000);
  }

  /* ------------------------------------------------------------------
     Terminal typewriter effect
     ------------------------------------------------------------------ */
  var typewriterTarget = document.getElementById('typewriterTarget');
  var typewriterCaret = document.getElementById('typewriterCaret');

  var codeLines = [
    { text: 'const developer = {', cls: [] },
    { text: '  name: "Rohan Ud Din",', cls: ['prop', 'str'] },
    { text: '  role: "Software Developer",', cls: ['prop', 'str'] },
    { text: '  education: "BS IT, UMT",', cls: ['prop', 'str'] },
    { text: '  stack: ["Python", "C++", "HTML 5", "Bootstrap", "CSS", "PHP", "Node Js", "SQL"],', cls: ['prop', 'str'] },
    { text: '  status: "open_to_opportunities"', cls: ['prop', 'str'] },
    { text: '};', cls: [] }
  ];

  function renderHighlighted(fullText) {
    // Lightweight syntax highlight matching the original static markup.
    var escaped = fullText
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // Highlight strings
    escaped = escaped.replace(/"([^"]*)"/g, '<span class="tok-str">"$1"</span>');
    // Highlight numbers
    escaped = escaped.replace(/:\s(\d+\.\d+|\d+)/g, ': <span class="tok-num">$1</span>');
    // Highlight const/keyword
    escaped = escaped.replace(/^const/, '<span class="tok-key">const</span>');
    escaped = escaped.replace(/developer/, '<span class="tok-var">developer</span>');
    // Highlight property names
    escaped = escaped.replace(/^(\s*)([a-zA-Z_]+)(:)/gm, '$1<span class="tok-prop">$2</span>$3');

    return escaped;
  }

  function typeTerminal() {
    if (!typewriterTarget) return;

    if (prefersReducedMotion) {
      var fullPlain = codeLines.map(function (l) { return l.text; }).join('\n');
      typewriterTarget.innerHTML = renderHighlighted(fullPlain);
      if (typewriterCaret) typewriterCaret.style.display = 'none';
      return;
    }

    var lineIndex = 0;
    var charIndex = 0;
    var builtLines = [];

    function typeChar() {
      if (lineIndex >= codeLines.length) {
        return; // done — caret keeps blinking via CSS
      }

      var currentLine = codeLines[lineIndex].text;

      if (charIndex <= currentLine.length) {
        var partial = builtLines.concat([currentLine.slice(0, charIndex)]).join('\n');
        typewriterTarget.innerHTML = renderHighlighted(partial);
        charIndex++;
        window.setTimeout(typeChar, 14 + Math.random() * 22);
      } else {
        builtLines.push(currentLine);
        lineIndex++;
        charIndex = 0;
        window.setTimeout(typeChar, 90);
      }
    }

    typeChar();
  }

  // Start typing once the hero terminal scrolls into view (or immediately
  // if IntersectionObserver isn't available).
  var terminalCard = document.querySelector('.terminal-card');
  var typewriterStarted = false;
  function startTypingOnce() {
    if (typewriterStarted) return;
    typewriterStarted = true;
    typeTerminal();
  }

  if (terminalCard && 'IntersectionObserver' in window) {
    var typeObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            startTypingOnce();
            obs.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );
    typeObserver.observe(terminalCard);
  } else {
    startTypingOnce();
  }

  // Safety net: start typing after a short delay regardless, in case the
  // card sits outside the observer's view due to an unusual layout.
  window.setTimeout(startTypingOnce, 1800);

  /* ------------------------------------------------------------------
     Particle network canvas — hero background
     ------------------------------------------------------------------ */
  var canvas = document.getElementById('particleCanvas');
  if (canvas && !prefersReducedMotion) {
    var ctx = canvas.getContext('2d');
    var hero = canvas.closest('.hero');
    var particles = [];
    var mouse = { x: null, y: null, radius: 130 };
    var particleCount = isCoarsePointer ? 35 : 70;
    var maxLinkDist = 130;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resizeCanvas() {
      var rect = hero.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = rect.width + 'px';
      canvas.style.height = rect.height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles(rect.width, rect.height);
    }

    function initParticles(w, h) {
      particles = [];
      for (var i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.6 + 0.6
        });
      }
    }

    function drawParticles() {
      var rect = hero.getBoundingClientRect();
      var w = rect.width;
      var h = rect.height;
      ctx.clearRect(0, 0, w, h);

      // Update + draw nodes
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        // Gentle repulsion from cursor
        if (mouse.x !== null) {
          var dx = p.x - mouse.x;
          var dy = p.y - mouse.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            var force = (mouse.radius - dist) / mouse.radius;
            p.x += (dx / (dist || 1)) * force * 1.1;
            p.y += (dy / (dist || 1)) * force * 1.1;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(34, 229, 255, 0.55)';
        ctx.fill();
      }

      // Draw links between close nodes
      for (var a = 0; a < particles.length; a++) {
        for (var b = a + 1; b < particles.length; b++) {
          var pa = particles[a];
          var pb = particles[b];
          var ddx = pa.x - pb.x;
          var ddy = pa.y - pb.y;
          var d = Math.sqrt(ddx * ddx + ddy * ddy);
          if (d < maxLinkDist) {
            var opacity = (1 - d / maxLinkDist) * 0.28;
            ctx.beginPath();
            ctx.moveTo(pa.x, pa.y);
            ctx.lineTo(pb.x, pb.y);
            ctx.strokeStyle = 'rgba(168, 85, 247, ' + opacity + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(drawParticles);
    }

    hero.addEventListener('mousemove', function (e) {
      var rect = hero.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    hero.addEventListener('mouseleave', function () {
      mouse.x = null;
      mouse.y = null;
    });

    resizeCanvas();
    window.addEventListener('resize', debounce(resizeCanvas, 200));
    requestAnimationFrame(drawParticles);
  }

  function debounce(fn, wait) {
    var t;
    return function () {
      clearTimeout(t);
      var args = arguments;
      var ctx = this;
      t = setTimeout(function () { fn.apply(ctx, args); }, wait);
    };
  }
})();
