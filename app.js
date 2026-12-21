/* ==========================================================================
   Dikshit Khater — Portfolio Interactivity & Bespoke 3D SQLite Engine
   Zero external dependencies · High-DPI Canvas 3D · Native <dialog> Inspector
   ========================================================================== */

(() => {
  'use strict';

  const REPO_URL = 'https://github.com/nst-org/exercism-sqlite';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     Pull Request Dataset (100% grounded in S232 submitted deliverables)
     ------------------------------------------------------------------------ */
  const PR_ITEMS = [
    {
      id: 'F1-0098',
      round: 1,
      type: 'Orient',
      title: 'Protein Translation — Starter File Orientation',
      branch: 'student/S232/F1-0098',
      targetFile: 'exercises/practice/protein-translation/protein-translation.sql',
      deliverable: 'work/S232/F1-0098.md',
      changeType: 'Docs / Analysis',
      color: '#818cf8',
      tags: ['SQL Schema', 'Code Reading', 'Quoted Evidence'],
      summary:
        'Analyzed the 8-line SQL starter file and documented its purpose, intended users, table schema (strand, result, and error columns), and execution workflow with direct quoted evidence.',
      highlights: [
        'Inspected the complete 8-line starter file at exercises/practice/protein-translation/protein-translation.sql.',
        'Mapped all three schema columns: strand, result, and error, explaining each column’s role in the exercise.',
        'Documented who uses the starter file and how solutions execute within the Exercism SQLite test workflow.',
        'Backed every technical statement with direct quoted lines inside work/S232/F1-0098.md.'
      ],
      snippetLabel: 'Schema Overview Documented in F1-0098.md',
      snippetHtml: `<span class="cm">-- Starter file: exercises/practice/protein-translation/protein-translation.sql</span>
<span class="cm">-- Columns identified &amp; documented with direct quoted evidence:</span>
  <span class="kw">strand</span>  <span class="cm">-- RNA input sequence column</span>
  <span class="kw">result</span>  <span class="cm">-- Translated protein output column</span>
  <span class="kw">error</span>   <span class="cm">-- Invalid codon / error message column</span>
<span class="cm">-- Deliverable: work/S232/F1-0098.md (8-line starter analysis)</span>`,
      orbitAngle: -0.9,
      orbitRadius: 158,
      orbitY: -54,
      orbitTilt: 0.22
    },
    {
      id: 'F2-0098',
      round: 2,
      type: 'Verify',
      title: 'Collatz Conjecture — COALESCE Failure Message Check',
      branch: 'student/S232/F2-0098',
      targetFile: 'exercises/practice/collatz-conjecture/test_reporter.sql',
      deliverable: 'work/S232/F2-0098.md',
      changeType: 'SQLite Verification',
      color: '#38bdf8',
      tags: ['In-Memory SQLite', 'UPDATE ... FROM', 'COALESCE'],
      summary:
        "Independently tested the UPDATE ... FROM query's COALESCE(actual.steps, 'NULL') logic in an in-memory SQLite database on macOS with mock tests and collatz tables, confirming it prints 'NULL' in failure messages instead of nullifying the whole string.",
      highlights: [
        'Reproduced the reporter logic in an isolated in-memory SQLite database on macOS.',
        'Created mock tests and collatz tables covering NULL and non-NULL step values.',
        "Verified COALESCE(actual.steps, 'NULL') outputs literal 'NULL' in concatenated failure messages.",
        'Prevented silent NULL propagation that would otherwise wipe out the entire formatted diagnostic string.'
      ],
      snippetLabel: 'Verified Query Pattern (In-Memory SQLite on macOS)',
      snippetHtml: `<span class="cm">-- Tested against mock tests &amp; collatz tables in :memory:</span>
<span class="kw">UPDATE</span> tests
<span class="kw">SET</span> message = <span class="cm">/* ... */</span> || <span class="fn">COALESCE</span>(actual.steps, <span class="st">'NULL'</span>)
<span class="kw">FROM</span> collatz <span class="kw">AS</span> actual
<span class="kw">WHERE</span> <span class="cm">/* row match */</span>;

<span class="add">+ Confirmed: prints literal 'NULL' instead of nullifying entire message</span>`,
      orbitAngle: 0.35,
      orbitRadius: 168,
      orbitY: -12,
      orbitTilt: -0.18
    },
    {
      id: 'F3-0098',
      round: 3,
      type: 'Limits',
      title: 'Resistor Color Duo — Specification Edge-Case Audit',
      branch: 'student/S232/F3-0098',
      targetFile: 'exercises/practice/resistor-color-duo/.docs/instructions.md',
      deliverable: 'work/S232/F3-0098.md',
      changeType: 'Spec Audit',
      color: '#fbbf24',
      tags: ['Edge Cases', 'Specification Gap', 'Markdown'],
      summary:
        'Audited the exercise specification and documented undocumented edge cases—inputs with fewer than two colors, invalid/unknown color names, and case sensitivity—noting that the spec only defines behavior for more than two colors.',
      highlights: [
        'Audited exercises/practice/resistor-color-duo/.docs/instructions.md line by line.',
        'Flagged missing behavior rules for inputs containing fewer than two colors.',
        'Documented unspecified handling for invalid or unknown color names.',
        'Identified unaddressed case sensitivity assumptions while noting the spec defines only >2-color inputs.'
      ],
      snippetLabel: 'Undocumented Edge Cases Recorded in F3-0098.md',
      snippetHtml: `<span class="cm"># Audit: resistor-color-duo/.docs/instructions.md</span>
<span class="add">+ Defined: inputs with more than two colors (ignore extra bands)</span>
<span class="warn">? Gap 01: fewer than two colors in input list</span>
<span class="warn">? Gap 02: invalid or unknown color names</span>
<span class="warn">? Gap 03: uppercase / mixed-case color sensitivity</span>`,
      orbitAngle: 1.62,
      orbitRadius: 152,
      orbitY: 42,
      orbitTilt: 0.25
    },
    {
      id: 'F4-0098',
      round: 4,
      type: 'Fix',
      title: 'Pangram — Enforce Strict Boolean Values with CHECK',
      branch: 'student/S232/F4-0098',
      targetFile: 'exercises/practice/pangram/create_test_table.sql',
      deliverable: 'work/S232/F4-0098.md + 1-line SQL fix',
      changeType: '1-Line SQL Fix',
      color: '#34d399',
      tags: ['CHECK Constraint', 'Before/After Test', 'Data Integrity'],
      summary:
        'Identified that expected BOOLEAN NOT NULL on line 15 did not prevent non-boolean values in SQLite. Added CHECK (expected IN (0, 1)) and ran before/after SQLite commands proving invalid inserts are rejected while all existing True/False test rows still load cleanly.',
      highlights: [
        'Pinpointed line 15 defect: SQLite type affinity allows non-boolean values inside BOOLEAN NOT NULL columns.',
        'Added minimal 1-line fix: CHECK (expected IN (0, 1)) in create_test_table.sql.',
        'Ran before/after SQLite CLI checks proving invalid values are now rejected with a constraint failure.',
        'Confirmed every existing True/False test row continues to load cleanly without regressions.'
      ],
      snippetLabel: '1-Line Constraint Fix (Line 15, create_test_table.sql)',
      snippetHtml: `<span class="cm">-- exercises/practice/pangram/create_test_table.sql (line 15)</span>
<span class="warn">-   expected BOOLEAN NOT NULL</span>
<span class="add">+   expected BOOLEAN NOT NULL CHECK (expected IN (0, 1))</span>

<span class="cm">-- Verified before/after in SQLite:</span>
<span class="cm">--   invalid insert  -&gt; REJECTED (CHECK constraint failed)</span>
<span class="cm">--   True/False rows -&gt; LOADED cleanly</span>`,
      orbitAngle: 2.85,
      orbitRadius: 162,
      orbitY: -36,
      orbitTilt: -0.24
    },
    {
      id: 'F5-0098',
      round: 5,
      type: 'Improve',
      title: 'D&D Character — Clarify Multi-Kind Schema Comment',
      branch: 'student/S232/F5-0098',
      targetFile: 'exercises/practice/dnd-character/create_test_table.sql',
      deliverable: 'work/S232/F5-0098.md + comment update',
      changeType: 'Schema Clarity',
      color: '#a78bfa',
      tags: ['Developer Experience', '19/19 Rows Verified', 'SQL Comments'],
      summary:
        "Improved beginner clarity by expanding the line 13 schema comment to explain why constitution and modifier are NULL while expected stores rule strings/JSON for ability and character rows (versus integers and '' for modifier rows). Verified in SQLite that all 19 rows (16 modifier, 1 ability, 2 character) load without errors.",
      highlights: [
        'Expanded the line 13 comment in exercises/practice/dnd-character/create_test_table.sql for newcomer readability.',
        'Explained why constitution and modifier are NULL for ability and character rows while expected holds rule strings/JSON.',
        "Contrasted those rows with modifier rows that populate integers and '' (empty string) as documented.",
        'Executed SQLite verification confirming all 19 rows (16 modifier, 1 ability, 2 character) load with zero errors.'
      ],
      snippetLabel: 'Row Breakdown Verified in SQLite (19 Total Rows)',
      snippetHtml: `<span class="cm">-- exercises/practice/dnd-character/create_test_table.sql (line 13)</span>
<span class="add">+ -- modifier rows (16): integer values; expected = ''</span>
<span class="add">+ -- ability row    (1): constitution/modifier = NULL; rule string/JSON</span>
<span class="add">+ -- character rows (2): constitution/modifier = NULL; rule string/JSON</span>

<span class="cm">-- Verified: 16 + 1 + 2 = 19 rows loaded in SQLite with 0 errors</span>`,
      orbitAngle: 4.15,
      orbitRadius: 158,
      orbitY: 28,
      orbitTilt: 0.16
    }
  ];

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('visible'), 2200);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Copied ${label}`);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast(`Copied ${label}`);
      } catch {
        showToast('Unable to copy automatically');
      }
      ta.remove();
    }
  }

  /* ------------------------------------------------------------------------
     Render PR Cards
     ------------------------------------------------------------------------ */
  const prGrid = document.getElementById('pr-grid');
  let activeFilter = 'all';
  let activeFocusId = 'F4-0098';
  let sceneController = null;

  function renderCards(filter = 'all') {
    if (!prGrid) return;
    const filtered = filter === 'all' ? PR_ITEMS : PR_ITEMS.filter((p) => p.type === filter);

    prGrid.innerHTML = '';
    filtered.forEach((pr, idx) => {
      const isWide = filter === 'all' && pr.id === 'F4-0098';
      const card = document.createElement('article');
      card.className = `pr-card${isWide ? ' span-wide' : ''}${pr.id === activeFocusId ? ' highlight' : ''}`;
      card.dataset.prId = pr.id;
      card.style.setProperty('--card-accent', pr.color);

      card.innerHTML = `
        <div class="pr-card-top">
          <div class="pr-badges">
            <span class="round-badge">Round 0${pr.round} &middot; ${pr.type}</span>
            <span class="task-id-badge">${pr.id}</span>
          </div>
          <span class="change-type-badge">${pr.changeType}</span>
        </div>

        <h3 class="pr-title">${pr.title}</h3>
        <p class="pr-summary">${pr.summary}</p>

        <dl class="pr-meta-grid">
          <div class="pr-meta-row">
            <dt>Branch</dt>
            <dd>${pr.branch}</dd>
          </div>
          <div class="pr-meta-row">
            <dt>Target File</dt>
            <dd>${pr.targetFile}</dd>
          </div>
          <div class="pr-meta-row">
            <dt>Deliverable</dt>
            <dd>${pr.deliverable}</dd>
          </div>
        </dl>

        <pre class="pr-snippet" aria-label="${pr.snippetLabel}">${pr.snippetHtml}</pre>

        <div class="pr-card-footer">
          <div class="pr-tags">
            ${pr.tags.map((t) => `<span class="mini-tag">${t}</span>`).join('')}
          </div>
          <button type="button" class="btn btn-secondary btn-sm" data-inspect="${pr.id}">
            Inspect PR Details &rarr;
          </button>
        </div>
      `;

      // Sync card hover to 3D node focus
      card.addEventListener('mouseenter', () => {
        setActiveFocus(pr.id, true);
      });
      card.querySelector('[data-inspect]').addEventListener('click', () => openDialog(pr.id));

      prGrid.appendChild(card);

      // Subtle stagger reveal
      if (!prefersReducedMotion) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(14px)';
        requestAnimationFrame(() => {
          setTimeout(() => {
            card.style.transition =
              'opacity 0.45s cubic-bezier(0.22,1,0.36,1), transform 0.28s cubic-bezier(0.22,1,0.36,1), border-color 0.28s ease, background-color 0.28s ease, box-shadow 0.28s ease';
            card.style.opacity = '1';
            card.style.transform = '';
          }, idx * 55);
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     Active Node Synchronization (Cards ↔ Pills ↔ 3D Scene)
     ------------------------------------------------------------------------ */
  const activeNodeBtn = document.getElementById('active-node-btn');

  function setActiveFocus(id, rotateScene = false) {
    activeFocusId = id;
    const item = PR_ITEMS.find((p) => p.id === id);
    if (!item) return;

    document.querySelectorAll('.node-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.focus === id);
    });
    document.querySelectorAll('.pipeline-step').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.openPr === id);
    });
    document.querySelectorAll('.pr-card').forEach((card) => {
      card.classList.toggle('highlight', card.dataset.prId === id);
    });

    if (activeNodeBtn) {
      activeNodeBtn.textContent = `Inspect ${id} →`;
      activeNodeBtn.style.borderColor = `${item.color}66`;
      activeNodeBtn.style.color = item.color;
    }

    if (sceneController && rotateScene) {
      sceneController.focusNode(id);
    }
  }

  /* ------------------------------------------------------------------------
     Native Accessible <dialog> Inspector
     ------------------------------------------------------------------------ */
  const dialog = document.getElementById('pr-dialog');
  const dialogShell = document.getElementById('dialog-shell');
  const dialogBadges = document.getElementById('dialog-badges');
  const dialogTitle = document.getElementById('dialog-title');
  const dialogSummary = document.getElementById('dialog-summary');
  const dialogFacts = document.getElementById('dialog-facts');
  const dialogHighlights = document.getElementById('dialog-highlights');
  const dialogSnippetLabel = document.getElementById('dialog-snippet-label');
  const dialogSnippet = document.getElementById('dialog-snippet');
  const dialogPrev = document.getElementById('dialog-prev');
  const dialogNext = document.getElementById('dialog-next');
  const dialogClose = document.getElementById('dialog-close');
  const dialogRepoLink = document.getElementById('dialog-repo-link');

  let currentDialogIndex = 3;

  function populateDialog(pr) {
    currentDialogIndex = PR_ITEMS.findIndex((item) => item.id === pr.id);
    dialog.style.setProperty('--dialog-accent', pr.color);

    dialogBadges.innerHTML = `
      <span class="round-badge" style="color:${pr.color}; border-color:${pr.color}66; background:${pr.color}1f;">
        Round 0${pr.round} &middot; ${pr.type}
      </span>
      <span class="task-id-badge">${pr.id}</span>
      <span class="change-type-badge">${pr.changeType}</span>
    `;
    dialogTitle.textContent = pr.title;
    dialogSummary.textContent = pr.summary;

    const facts = [
      { label: 'Git Branch', value: pr.branch },
      { label: 'Deliverable', value: pr.deliverable },
      { label: 'Target File', value: pr.targetFile },
      { label: 'Repository', value: 'nst-org/exercism-sqlite' }
    ];

    dialogFacts.innerHTML = facts
      .map(
        (f) => `
      <div class="dialog-fact">
        <div class="dialog-fact-info">
          <span>${f.label}</span>
          <code>${f.value}</code>
        </div>
        <button type="button" class="copy-btn" data-copy="${f.value}" data-copy-label="${f.label}">Copy</button>
      </div>
    `
      )
      .join('');

    dialogFacts.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', () => copyText(btn.dataset.copy, btn.dataset.copyLabel));
    });

    dialogHighlights.innerHTML = pr.highlights.map((h) => `<li>${h}</li>`).join('');
    dialogSnippetLabel.textContent = pr.snippetLabel;
    dialogSnippet.innerHTML = pr.snippetHtml;

    const targetRepoPath = `${REPO_URL}/blob/main/${pr.targetFile}`;
    dialogRepoLink.href = targetRepoPath;
  }

  function openDialog(id) {
    const pr = PR_ITEMS.find((p) => p.id === id);
    if (!pr || !dialog) return;
    setActiveFocus(id, true);
    populateDialog(pr);
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  }

  function closeDialog() {
    if (!dialog) return;
    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
  }

  dialogClose?.addEventListener('click', closeDialog);
  dialog?.addEventListener('click', (e) => {
    if (e.target === dialog) closeDialog();
  });
  dialogShell?.addEventListener('click', (e) => e.stopPropagation());

  dialogPrev?.addEventListener('click', () => {
    const idx = (currentDialogIndex - 1 + PR_ITEMS.length) % PR_ITEMS.length;
    const pr = PR_ITEMS[idx];
    setActiveFocus(pr.id, true);
    populateDialog(pr);
  });

  dialogNext?.addEventListener('click', () => {
    const idx = (currentDialogIndex + 1) % PR_ITEMS.length;
    const pr = PR_ITEMS[idx];
    setActiveFocus(pr.id, true);
    populateDialog(pr);
  });

  /* ------------------------------------------------------------------------
     Wire Filter Tabs, Quick Node Bar, Pipeline Strip, & Header
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      activeFilter = tab.dataset.filter;
      document.querySelectorAll('.filter-tab').forEach((t) => {
        t.setAttribute('aria-pressed', String(t === tab));
      });
      renderCards(activeFilter);
    });
  });

  document.querySelectorAll('.node-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      setActiveFocus(pill.dataset.focus, true);
    });
  });

  document.querySelectorAll('.pipeline-step').forEach((step) => {
    step.addEventListener('click', () => {
      openDialog(step.dataset.openPr);
    });
  });

  activeNodeBtn?.addEventListener('click', () => openDialog(activeFocusId));

  // Header scroll glass transition & active nav link
  const header = document.getElementById('site-header');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[data-nav]'));
  const observedSections = navLinks
    .map((a) => document.getElementById(a.dataset.nav))
    .filter(Boolean);

  window.addEventListener(
    'scroll',
    () => {
      header?.classList.toggle('scrolled', window.scrollY > 18);
    },
    { passive: true }
  );

  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((a) => {
              a.classList.toggle('active', a.dataset.nav === entry.target.id);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    observedSections.forEach((sec) => navObserver.observe(sec));

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in-view'));
  }

  // Mobile menu drawer
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(open) {
    mobileDrawer?.classList.toggle('open', open);
    mobileDrawer?.setAttribute('aria-hidden', String(!open));
    mobileBtn?.setAttribute('aria-expanded', String(open));
  }

  mobileBtn?.addEventListener('click', () => {
    const isOpen = mobileDrawer?.classList.contains('open');
    setDrawerOpen(!isOpen);
  });

  mobileDrawer?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => setDrawerOpen(false));
  });

  /* ------------------------------------------------------------------------
     Bespoke Interactive 3D SQLite Core & PR Constellation Engine
     Pure Canvas 2D perspective projection with real depth sorting
     ------------------------------------------------------------------------ */
  function createDatabaseScene3D(canvas, frame) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    let width = 520;
    let height = 500;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Camera state
    let yaw = 0.42;
    let pitch = 0.36;
    let targetYaw = 0.42;
    let targetPitch = 0.36;
    let autoSpin = !prefersReducedMotion;
    let isDragging = false;
    let dragMoved = false;
    let lastX = 0;
    let lastY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let hoveredId = null;
    let time = 0;
    let rafId = 0;
    let lastNodeScreens = [];

    // Ambient 3D starfield / telemetry motes
    const particles = Array.from({ length: 84 }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 84);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 195 + (i % 7) * 18;
      return {
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.cos(phi) * 0.72,
        z: r * Math.sin(phi) * Math.sin(theta),
        size: 1 + (i % 3) * 0.55,
        hue: i % 3 === 0 ? '#38bdf8' : i % 3 === 1 ? '#818cf8' : '#34d399',
        phase: i * 0.6
      };
    });

    // Core stacked SQLite disk layers (bottom → top)
    const layers = [
      { y: 56, h: 16, r: 66, color: '#38bdf8', label: 'STORAGE' },
      { y: 20, h: 16, r: 66, color: '#818cf8', label: 'SCHEMA' },
      { y: -16, h: 16, r: 66, color: '#fbbf24', label: 'CHECKS' },
      { y: -52, h: 16, r: 66, color: '#34d399', label: 'TESTS' }
    ];

    function resize() {
      const rect = frame.getBoundingClientRect();
      width = Math.max(240, rect.width);
      height = Math.max(240, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function project(x, y, z) {
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const cx = Math.cos(pitch);
      const sx = Math.sin(pitch);

      // Yaw around Y
      const x1 = x * cy - z * sy;
      const z1 = x * sy + z * cy;
      // Pitch around X
      const y2 = y * cx - z1 * sx;
      const z2 = y * sx + z1 * cx;

      const fov = Math.min(width, height) * 1.15;
      const dist = 480;
      const scale = fov / (dist + z2);

      return {
        sx: width / 2 + x1 * scale,
        sy: height / 2 + y2 * scale,
        depth: z2,
        scale
      };
    }

    function hexToRgba(hex, alpha) {
      const clean = hex.replace('#', '');
      const n = parseInt(clean, 16);
      const r = (n >> 16) & 255;
      const g = (n >> 8) & 255;
      const b = n & 255;
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    function drawOrbitRing(radius, tiltX, tiltZ, color, alpha, dashed = false) {
      const segs = 90;
      ctx.save();
      ctx.beginPath();
      if (dashed) ctx.setLineDash([4, 7]);
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        let x = Math.cos(a) * radius;
        let y = Math.sin(a) * radius * Math.sin(tiltX);
        let z = Math.sin(a) * radius * Math.cos(tiltX);
        // Apply slight roll
        const xr = x * Math.cos(tiltZ) - y * Math.sin(tiltZ);
        const yr = x * Math.sin(tiltZ) + y * Math.cos(tiltZ);
        const p = project(xr, yr, z);
        if (i === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      }
      ctx.strokeStyle = hexToRgba(color, alpha);
      ctx.lineWidth = 1.15;
      ctx.stroke();
      ctx.restore();
    }

    function drawCoreLayer(layer, bobOffset) {
      const sides = 8; // crisp octagonal tech prism
      const topY = layer.y + bobOffset - layer.h / 2;
      const botY = layer.y + bobOffset + layer.h / 2;
      const topPts = [];
      const botPts = [];
      const rot = time * 0.14;

      for (let i = 0; i < sides; i++) {
        const a = rot + (i / sides) * Math.PI * 2;
        const x = Math.cos(a) * layer.r;
        const z = Math.sin(a) * layer.r;
        topPts.push(project(x, topY, z));
        botPts.push(project(x, botY, z));
      }

      // Draw side faces (depth sorted back → front)
      const faces = [];
      for (let i = 0; i < sides; i++) {
        const j = (i + 1) % sides;
        const avgDepth = (topPts[i].depth + topPts[j].depth + botPts[i].depth + botPts[j].depth) / 4;
        faces.push({ i, j, avgDepth });
      }
      faces.sort((a, b) => b.avgDepth - a.avgDepth);

      faces.forEach(({ i, j, avgDepth }) => {
        const light = Math.max(0.16, Math.min(0.62, 0.42 - avgDepth / 220));
        ctx.beginPath();
        ctx.moveTo(topPts[i].sx, topPts[i].sy);
        ctx.lineTo(topPts[j].sx, topPts[j].sy);
        ctx.lineTo(botPts[j].sx, botPts[j].sy);
        ctx.lineTo(botPts[i].sx, botPts[i].sy);
        ctx.closePath();
        ctx.fillStyle = hexToRgba(layer.color, light * 0.34);
        ctx.fill();
        ctx.strokeStyle = hexToRgba(layer.color, 0.25 + light * 0.55);
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Top face with glossy diagonal gradient
      ctx.beginPath();
      topPts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.sx, p.sy) : ctx.lineTo(p.sx, p.sy)));
      ctx.closePath();
      const grad = ctx.createLinearGradient(
        topPts[0].sx,
        topPts[0].sy,
        topPts[4].sx,
        topPts[4].sy
      );
      grad.addColorStop(0, hexToRgba(layer.color, 0.36));
      grad.addColorStop(0.5, 'rgba(15, 23, 42, 0.58)');
      grad.addColorStop(1, hexToRgba(layer.color, 0.14));
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = hexToRgba(layer.color, 0.85);
      ctx.lineWidth = 1.35;
      ctx.stroke();

      // Inner glowing circuit ring on top face
      ctx.beginPath();
      for (let i = 0; i < sides; i++) {
        const a = rot + (i / sides) * Math.PI * 2;
        const p = project(Math.cos(a) * layer.r * 0.58, topY, Math.sin(a) * layer.r * 0.58);
        if (i === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      }
      ctx.closePath();
      ctx.strokeStyle = hexToRgba(layer.color, 0.45);
      ctx.lineWidth = 0.9;
      ctx.stroke();

      // Tiny corner LEDs
      for (let i = 0; i < sides; i += 2) {
        const p = topPts[i];
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, 2.2 * p.scale, 0, Math.PI * 2);
        ctx.fillStyle = '#e2f4ff';
        ctx.fill();
      }
    }

    function drawOctaNode(cx, cy, cz, radius, color, isActive, isHovered, spinAngle) {
      const s = radius * (isActive ? 1.24 : isHovered ? 1.15 : 1);
      const localVerts = [
        [0, -s * 1.25, 0],
        [s, 0, 0],
        [0, 0, s],
        [-s, 0, 0],
        [0, 0, -s],
        [0, s * 1.25, 0]
      ];
      const cosA = Math.cos(spinAngle);
      const sinA = Math.sin(spinAngle);
      const pts = localVerts.map(([vx, vy, vz]) => {
        const rx = vx * cosA - vz * sinA;
        const rz = vx * sinA + vz * cosA;
        return project(cx + rx, cy + vy, cz + rz);
      });

      const faces = [
        [0, 1, 2],
        [0, 2, 3],
        [0, 3, 4],
        [0, 4, 1],
        [5, 2, 1],
        [5, 3, 2],
        [5, 4, 3],
        [5, 1, 4]
      ];

      // Ambient halo
      const center = project(cx, cy, cz);
      const haloR = (isActive ? 42 : isHovered ? 34 : 24) * center.scale;
      const halo = ctx.createRadialGradient(center.sx, center.sy, 2, center.sx, center.sy, haloR);
      halo.addColorStop(0, hexToRgba(color, isActive ? 0.55 : isHovered ? 0.42 : 0.25));
      halo.addColorStop(1, hexToRgba(color, 0));
      ctx.beginPath();
      ctx.arc(center.sx, center.sy, haloR, 0, Math.PI * 2);
      ctx.fillStyle = halo;
      ctx.fill();

      // Depth-sorted faces
      const sorted = faces
        .map((f) => ({
          f,
          depth: (pts[f[0]].depth + pts[f[1]].depth + pts[f[2]].depth) / 3
        }))
        .sort((a, b) => b.depth - a.depth);

      sorted.forEach(({ f }, idx) => {
        const shade = 0.24 + (idx / sorted.length) * 0.56;
        ctx.beginPath();
        ctx.moveTo(pts[f[0]].sx, pts[f[0]].sy);
        ctx.lineTo(pts[f[1]].sx, pts[f[1]].sy);
        ctx.lineTo(pts[f[2]].sx, pts[f[2]].sy);
        ctx.closePath();
        ctx.fillStyle = hexToRgba(color, isActive ? shade * 0.85 : shade * 0.62);
        ctx.fill();
        ctx.strokeStyle = isActive || isHovered ? '#ffffff' : hexToRgba(color, 0.95);
        ctx.lineWidth = isActive ? 1.25 : 0.95;
        ctx.stroke();
      });

      return center;
    }

    function renderFrame() {
      ctx.clearRect(0, 0, width, height);

      // Center ambient aura
      const coreCenter = project(0, 0, 0);
      const aura = ctx.createRadialGradient(
        coreCenter.sx,
        coreCenter.sy,
        12,
        coreCenter.sx,
        coreCenter.sy,
        Math.min(width, height) * 0.48
      );
      aura.addColorStop(0, 'rgba(56, 189, 248, 0.16)');
      aura.addColorStop(0.45, 'rgba(129, 140, 248, 0.08)');
      aura.addColorStop(1, 'rgba(5, 7, 13, 0)');
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, width, height);

      // Orbit rings
      drawOrbitRing(160, 0.22, 0.08, '#38bdf8', 0.22, true);
      drawOrbitRing(126, -0.32, -0.15, '#818cf8', 0.16, false);
      drawOrbitRing(194, 0.12, -0.05, '#34d399', 0.1, true);

      // Compute 3D node positions
      const nodes = PR_ITEMS.map((pr, idx) => {
        const angle = pr.orbitAngle + time * 0.18;
        const bob = Math.sin(time * 1.4 + idx * 1.3) * 8;
        const x = Math.cos(angle) * pr.orbitRadius;
        const z = Math.sin(angle) * pr.orbitRadius;
        const y = pr.orbitY + Math.sin(angle) * 28 * pr.orbitTilt + bob;
        const proj = project(x, y, z);
        return { pr, x, y, z, proj, idx };
      });

      // Vertical glowing data spine inside SQLite core
      const spineTop = project(0, -82, 0);
      const spineBot = project(0, 82, 0);
      const spineGrad = ctx.createLinearGradient(spineTop.sx, spineTop.sy, spineBot.sx, spineBot.sy);
      spineGrad.addColorStop(0, 'rgba(52, 211, 153, 0.0)');
      spineGrad.addColorStop(0.25, 'rgba(56, 189, 248, 0.5)');
      spineGrad.addColorStop(0.75, 'rgba(129, 140, 248, 0.5)');
      spineGrad.addColorStop(1, 'rgba(56, 189, 248, 0.0)');
      ctx.beginPath();
      ctx.moveTo(spineTop.sx, spineTop.sy);
      ctx.lineTo(spineBot.sx, spineBot.sy);
      ctx.strokeStyle = spineGrad;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Depth-sort particles behind core
      const projectedParticles = particles.map((pt) => ({
        pt,
        p: project(pt.x, pt.y, pt.z)
      }));
      projectedParticles.sort((a, b) => b.p.depth - a.p.depth);

      projectedParticles.forEach(({ pt, p }) => {
        if (p.depth <= 0) return;
        const twinkle = 0.25 + 0.3 * Math.sin(time * 1.6 + pt.phase);
        const fade = Math.max(0.08, Math.min(0.65, 1 - p.depth / 380));
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, pt.size * p.scale, 0, Math.PI * 2);
        ctx.fillStyle = hexToRgba(pt.hue, twinkle * fade);
        ctx.fill();
      });

      // Build unified draw list for depth sorting (back nodes, core, front nodes)
      const backNodes = nodes.filter((n) => n.proj.depth > 18).sort((a, b) => b.proj.depth - a.proj.depth);
      const frontNodes = nodes.filter((n) => n.proj.depth <= 18).sort((a, b) => b.proj.depth - a.proj.depth);

      function drawNodeWithArc(n) {
        const isActive = n.pr.id === activeFocusId;
        const isHovered = n.pr.id === hoveredId;

        // Data-link arc to central SQLite core layer
        const coreAttachY = -52 + (n.idx % 4) * 34;
        const anchor = project(0, coreAttachY, 0);
        const midX = (anchor.sx + n.proj.sx) / 2;
        const midY = (anchor.sy + n.proj.sy) / 2 - 22;

        ctx.beginPath();
        ctx.moveTo(anchor.sx, anchor.sy);
        ctx.quadraticCurveTo(midX, midY, n.proj.sx, n.proj.sy);
        ctx.strokeStyle = hexToRgba(n.pr.color, isActive ? 0.8 : isHovered ? 0.65 : 0.26);
        ctx.lineWidth = isActive ? 1.8 : 1;
        ctx.stroke();

        // Moving pulse packet along arc for active/hovered node
        if (isActive || isHovered || !prefersReducedMotion) {
          const t = (time * (isActive ? 0.68 : 0.32) + n.idx * 0.27) % 1;
          const inv = 1 - t;
          const px = inv * inv * anchor.sx + 2 * inv * t * midX + t * t * n.proj.sx;
          const py = inv * inv * anchor.sy + 2 * inv * t * midY + t * t * n.proj.sy;
          ctx.beginPath();
          ctx.arc(px, py, isActive ? 3 : 2, 0, Math.PI * 2);
          ctx.fillStyle = isActive ? '#ffffff' : n.pr.color;
          ctx.fill();
        }

        const center = drawOctaNode(
          n.x,
          n.y,
          n.z,
          17,
          n.pr.color,
          isActive,
          isHovered,
          time * 0.9 + n.idx
        );

        // Crisp floating node label
        const label = `F${n.pr.round} · ${n.pr.type}`;
        ctx.font = `${isActive ? '700' : '600'} ${Math.round(10.5 * Math.max(0.88, Math.min(1.12, center.scale)))}px "JetBrains Mono", ui-monospace, monospace`;
        const metrics = ctx.measureText(label);
        const padX = 8;
        const boxW = metrics.width + padX * 2;
        const boxH = 20;
        const lx = center.sx - boxW / 2;
        const ly = center.sy + 24 * center.scale;

        ctx.beginPath();
        ctx.roundRect(lx, ly, boxW, boxH, 999);
        ctx.fillStyle = isActive ? 'rgba(9, 14, 28, 0.95)' : 'rgba(6, 10, 19, 0.8)';
        ctx.fill();
        ctx.strokeStyle = isActive || isHovered ? n.pr.color : hexToRgba(n.pr.color, 0.42);
        ctx.lineWidth = isActive ? 1.3 : 0.9;
        ctx.stroke();

        ctx.fillStyle = isActive || isHovered ? '#f8fafc' : '#cbd5e1';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, center.sx, ly + boxH / 2 + 0.5);

        return { id: n.pr.id, sx: center.sx, sy: center.sy, r: Math.max(28, 28 * center.scale) };
      }

      const hitList = [];
      backNodes.forEach((n) => hitList.push(drawNodeWithArc(n)));

      // Draw central stacked SQLite layers (bottom → top based on camera pitch)
      const orderedLayers = pitch >= 0 ? layers : [...layers].reverse();
      orderedLayers.forEach((layer, idx) => {
        const bob = Math.sin(time * 1.15 + idx * 0.45) * 3.5;
        drawCoreLayer(layer, bob);
      });

      frontNodes.forEach((n) => hitList.push(drawNodeWithArc(n)));

      // Foreground particles
      projectedParticles.forEach(({ pt, p }) => {
        if (p.depth > 0) return;
        const twinkle = 0.3 + 0.35 * Math.sin(time * 1.8 + pt.phase);
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, pt.size * p.scale, 0, Math.PI * 2);
        ctx.fillStyle = hexToRgba(pt.hue, twinkle * 0.75);
        ctx.fill();
      });

      lastNodeScreens = hitList;
    }

    function step() {
      if (autoSpin && !isDragging) {
        targetYaw += 0.0038;
      }
      yaw += (targetYaw + pointerX * 0.14 - yaw) * 0.08;
      pitch += (targetPitch + pointerY * 0.1 - pitch) * 0.08;
      pitch = Math.max(-0.62, Math.min(0.88, pitch));
      if (!prefersReducedMotion || autoSpin) {
        time += autoSpin ? 0.014 : 0.004;
      }

      renderFrame();
      rafId = requestAnimationFrame(step);
    }

    function findHit(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      for (let i = lastNodeScreens.length - 1; i >= 0; i--) {
        const n = lastNodeScreens[i];
        const dx = x - n.sx;
        const dy = y - n.sy;
        if (dx * dx + dy * dy <= n.r * n.r) return n.id;
      }
      return null;
    }

    canvas.addEventListener('pointerdown', (e) => {
      isDragging = true;
      dragMoved = false;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture?.(e.pointerId);
    });

    canvas.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 1.4;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 1.0;

      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        if (Math.abs(dx) + Math.abs(dy) > 3) dragMoved = true;
        targetYaw += dx * 0.008;
        targetPitch = Math.max(-0.6, Math.min(0.82, targetPitch + dy * 0.006));
        lastX = e.clientX;
        lastY = e.clientY;
        canvas.style.cursor = 'grabbing';
        return;
      }

      const hit = findHit(e.clientX, e.clientY);
      hoveredId = hit;
      canvas.style.cursor = hit ? 'pointer' : 'grab';
    });

    function endDrag(e) {
      if (!isDragging) return;
      isDragging = false;
      canvas.releasePointerCapture?.(e.pointerId);
      if (!dragMoved) {
        const hit = findHit(e.clientX, e.clientY);
        if (hit) {
          openDialog(hit);
        }
      }
      canvas.style.cursor = hoveredId ? 'pointer' : 'grab';
    }

    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);
    canvas.addEventListener('pointerleave', () => {
      pointerX = 0;
      pointerY = 0;
      hoveredId = null;
    });

    const toggleBtn = document.getElementById('toggle-spin');
    const resetBtn = document.getElementById('reset-camera');

    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', String(autoSpin));
      toggleBtn.textContent = autoSpin ? 'Pause' : 'Play';
      toggleBtn.addEventListener('click', () => {
        autoSpin = !autoSpin;
        toggleBtn.setAttribute('aria-pressed', String(autoSpin));
        toggleBtn.textContent = autoSpin ? 'Pause' : 'Play';
      });
    }

    resetBtn?.addEventListener('click', () => {
      targetYaw = 0.42;
      targetPitch = 0.36;
      setActiveFocus('F4-0098', false);
      showToast('3D view reset');
    });

    const ro = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
    ro?.observe(frame);
    window.addEventListener('resize', resize);

    resize();
    step();

    return {
      focusNode(id) {
        const item = PR_ITEMS.find((p) => p.id === id);
        if (!item) return;
        const desired = -(item.orbitAngle + time * 0.18) + Math.PI / 2;
        targetYaw = desired;
        targetPitch = item.orbitY < 0 ? 0.42 : 0.24;
      },
      destroy() {
        cancelAnimationFrame(rafId);
        ro?.disconnect();
      }
    };
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  renderCards('all');
  setActiveFocus('F4-0098', false);

  const canvas = document.getElementById('scene-canvas');
  const frame = document.getElementById('canvas-frame');
  if (canvas && frame) {
    sceneController = createDatabaseScene3D(canvas, frame);
  }
})();
