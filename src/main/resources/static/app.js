(() => {
  'use strict';

  const FALLBACK_PROFILE = {
    name: 'Abhishek Kumar Giri',
    title: 'Java Backend Developer | Computer Science & Engineering Undergraduate',
    location: 'Greater Noida, Uttar Pradesh, India',
    email: 'abhishekgoswami9292@gmail.com',
    phone: '+91-8603391582',
    github: 'https://github.com/abhi123-alt',
    linkedin: 'https://www.linkedin.com/in/atith-abhishek-06bb51225',
    codingProfiles: {
      leetcode: 'https://leetcode.com/u/Pathdeveloper/',
      codeforces: 'https://codeforces.com/profile/Pathdeveloper',
      codechef: 'https://www.codechef.com/users/glbitm_287'
    },
    education: {
      degree: 'B.Tech, Computer Science & Engineering',
      institution: 'GL Bajaj Institute of Technology & Management',
      cgpa: '8.0075/10'
    },
    highlights: [
      '800+ DSA Questions Solved',
      'Founder @ Tripnova (Pre-launch)',
      'Selected for GSSoC 2026',
      '1,000+ Users / 300+ Concurrent on StudyTrack'
    ]
  };

  const STACK_SUMMARY = {
    languages: ['Java', 'C', 'SQL', 'JavaScript'],
    backend: ['Servlets', 'JSP', 'MVC', 'Spring Boot', 'Spring MVC', 'Spring Security', 'REST APIs', 'Apache Tomcat'],
    persistence: ['JDBC', 'HikariCP', 'Spring JDBC', 'JPA', 'Hibernate', 'PostgreSQL', 'Neon DB', 'MySQL', 'Redis'],
    cloudAndTools: ['AWS Cloud Fundamentals', 'Docker', 'Maven', 'Gradle', 'Render', 'Git', 'Prompt Engineering']
  };

  const PROJECTS = [
    {
      id: 'studytrack',
      title: 'StudyTrack',
      category: 'backend',
      badge: 'Flagship Full-Stack Java Web App',
      badgeTone: 'badge-emerald',
      summary: 'Web-based quiz management platform for colleges to conduct, manage, and organize online assessments at scale.',
      tech: ['Java', 'JSP', 'Servlets', 'MVC', 'PostgreSQL', 'Neon DB', 'JDBC', 'HikariCP', 'Tomcat 10', 'Maven', 'Render'],
      github: 'https://lnkd.in/gAuaEim3',
      live: 'https://quiz-app-3mwr.onrender.com',
      bullets: [
        'Implemented 3-level Role-Based Access Control (Super Admin, Semi Admin, User) with isolated dashboards, permissions, and session management.',
        'Designed for scale to support 1,000+ users across the application and 300+ simultaneous participants in a single quiz.',
        'Integrated cloud PostgreSQL (Neon DB) via JDBC with HikariCP connection pooling and deployed on Render with Apache Tomcat 10.'
      ],
      architecture: {
        overview: 'Layered Java MVC web application built on Jakarta Servlets, JSP views, session-backed RBAC filters, and HikariCP pooled connections to Neon PostgreSQL.',
        modules: [
          'Super Admin Control Plane: Create, manage, and delete Semi Admin accounts plus centralized oversight of registered users.',
          'Semi Admin Quiz Engine: Author, schedule, and delete quizzes; monitor participant submissions and performance.',
          'Student Assessment Flow: Authenticated quiz sessions, real-time submission handling, and instant performance/results view.',
          'Data Access Layer: JDBC prepared statements backed by HikariCP pool to sustain 300+ concurrent quiz takers cleanly.'
        ]
      }
    },
    {
      id: 'lexical-analyzer',
      title: 'Lexical Analyzer',
      category: 'compiler',
      badge: 'Compiler Design • Core Java',
      badgeTone: 'badge-amber',
      summary: 'Custom lexical analyzer built from scratch in Java without external lexer-generator tools.',
      tech: ['Java', 'Compiler Design', 'OOP', 'State Machine', 'Exception Handling'],
      github: 'https://github.com/abhi123-alt/lexical-Analyser',
      live: null,
      bullets: [
        'Scans source code character by character into a structured token stream using one-character lookahead.',
        'Recognizes keywords (int, if, else, while, return), identifiers, integer/string literals, operators (+, -, *, /, =, ==, !=, <, <=, >, >=), and delimiters ( ) { } ; ,.',
        'Handles single-line/multi-line comments and whitespace while tracking exact line and column coordinates; throws custom LexerException on errors.'
      ],
      architecture: {
        overview: 'Modular OOP compiler front-end split cleanly into Lexer, Token, TokenType, LexerException, and Main classes for extensibility.',
        modules: [
          'Lexer: Character cursor, peek/peekNext lookahead, line/column tracker, and comment/whitespace skipping.',
          'Token & TokenType: Typed token records preserving exact lexeme and source coordinates for downstream parsing.',
          'LexerException: Custom runtime diagnostic reporting unterminated strings, unterminated block comments, and unexpected characters.'
        ]
      }
    },
    {
      id: 'bus-ticketing',
      title: 'Bus Ticketing System',
      category: 'desktop',
      badge: 'JDBC & Transactions',
      badgeTone: 'badge-cyan',
      summary: 'Java JDBC application managing bus fleets, passenger records, seat capacity, and atomic ticket bookings.',
      tech: ['Java', 'JDBC', 'MySQL', 'SQL', 'Transactions', 'CRUD'],
      github: 'https://github.com/abhi123-alt/javaProjects',
      live: null,
      bullets: [
        'Implemented full CRUD workflows for adding, updating, deleting, and listing buses including capacity management.',
        'Built ticket booking, lookup by bus number or passenger, and cancellation flows with boarding and destination details.',
        'Applied database transaction handling to guarantee booking consistency and prevent partial updates.'
      ],
      architecture: {
        overview: 'Relational MySQL schema integrated via pure Java JDBC with explicit transaction boundaries (commit/rollback) around seat reservation and cancellation.',
        modules: [
          'Fleet CRUD DAO: Manages bus metadata, routes, and real-time available capacity.',
          'Transactional Booking Engine: Atomically validates seat availability, records passenger ticket, and updates capacity.',
          'Query & Cancellation Module: Retrieves bookings by bus number or passenger and restores seats safely on cancellation.'
        ]
      }
    },
    {
      id: 'gui-calculator',
      title: 'GUI Calculator',
      category: 'desktop',
      badge: 'Java Swing & Event-Driven OOP',
      badgeTone: 'badge-cyan',
      summary: 'Interactive desktop calculator built with Java Swing and AWT using clean event-driven OOP principles.',
      tech: ['Java', 'Java Swing', 'AWT', 'Event-Driven Programming', 'OOP'],
      github: 'https://github.com/abhi123-alt/javaProjects',
      live: null,
      bullets: [
        'Built an interactive Swing interface supporting addition, subtraction, multiplication, and division.',
        'Applied event-driven programming and OOP design to keep UI layout and calculation logic modular.',
        'Implemented and tested UI event handlers for accurate arithmetic and reliable edge-case input handling.'
      ],
      architecture: {
        overview: 'Desktop GUI application pairing Swing/AWT components with dedicated action listeners and encapsulated arithmetic state management.',
        modules: [
          'Swing UI Frame: Structured button grid and display panel with responsive component layout.',
          'Event Dispatcher: ActionListeners separating button input events from core calculation state.',
          'Input Guarding: Validates operator chaining and user input edge cases before evaluation.'
        ]
      }
    }
  ];

  const SKILL_GROUPS = [
    {
      category: 'java',
      title: 'Programming Languages',
      count: '4 Core',
      items: ['Java', 'C', 'SQL', 'JavaScript']
    },
    {
      category: 'java',
      title: 'Java, OOP & DSA',
      count: '800+ Solved',
      items: ['Core Java', 'Object-Oriented Programming (OOP)', 'Collections Framework', 'Exception Handling', 'Multithreading Fundamentals', 'Java Swing', 'AWT', 'Data Structures & Algorithms (800+ Questions)']
    },
    {
      category: 'backend',
      title: 'Backend & Web Frameworks',
      count: 'Spring + Jakarta',
      items: ['Servlets', 'JSP', 'MVC Architecture', 'Spring Framework', 'Spring Boot', 'Spring MVC', 'REST APIs', 'HTTP', 'Session Management', 'Apache Tomcat']
    },
    {
      category: 'backend',
      title: 'Security & Authorization',
      count: 'RBAC',
      items: ['Spring Security', 'Role-Based Access Control (RBAC)', 'Multi-Level Authorization', 'Authentication and Authorization']
    },
    {
      category: 'data',
      title: 'Persistence & Data Access',
      count: 'ORM + Pooling',
      items: ['JDBC', 'HikariCP (Connection Pooling)', 'Spring JDBC', 'JPA', 'Hibernate']
    },
    {
      category: 'data',
      title: 'Databases & Caching',
      count: 'SQL + Redis',
      items: ['MySQL', 'PostgreSQL', 'Neon DB (Cloud-Hosted PostgreSQL)', 'SQL', 'DBMS', 'Relational Database Design', 'Primary and Foreign Keys', 'Data Integrity', 'Transactions', 'Redis', 'Caching']
    },
    {
      category: 'tools',
      title: 'Frontend Technologies',
      count: 'Web UI',
      items: ['HTML', 'CSS', 'JavaScript']
    },
    {
      category: 'tools',
      title: 'Tools, Build & Containers',
      count: 'Workflow',
      items: ['Git', 'GitHub', 'Maven', 'Gradle', 'Docker', 'IntelliJ IDEA', 'Eclipse', 'VS Code']
    },
    {
      category: 'tools',
      title: 'Cloud, Deployment & AI',
      count: 'Cloud + AI',
      items: ['AWS Cloud Fundamentals', 'Render (Application Deployment)', 'Prompt Engineering', 'Applied AI Concepts', 'MS Word', 'MS Excel', 'Canva']
    }
  ];

  const RBAC_ROLES = {
    super_admin: {
      view: 'SuperAdminDashboard.jsp',
      session: 'HttpSession [SUPER_ADMIN]',
      permissions: [
        { action: 'Create, manage & delete Semi Admin accounts', allowed: true },
        { action: 'Manage all registered users & permissions', allowed: true },
        { action: 'Create, publish & delete college quizzes', allowed: true },
        { action: 'Inspect system-wide quiz results & analytics', allowed: true },
        { action: 'Participate as a student candidate', allowed: false }
      ]
    },
    semi_admin: {
      view: 'SemiAdminConsole.jsp',
      session: 'HttpSession [SEMI_ADMIN]',
      permissions: [
        { action: 'Create, manage & delete Semi Admin accounts', allowed: false },
        { action: 'Manage all registered users & permissions', allowed: false },
        { action: 'Create, publish & delete college quizzes', allowed: true },
        { action: 'View results & performance for managed quizzes', allowed: true },
        { action: 'Organize online assessments for students', allowed: true }
      ]
    },
    user: {
      view: 'StudentQuizPortal.jsp',
      session: 'HttpSession [USER]',
      permissions: [
        { action: 'Create, manage & delete Semi Admin accounts', allowed: false },
        { action: 'Create or delete quizzes', allowed: false },
        { action: 'Browse & take available online quizzes', allowed: true },
        { action: 'View personal quiz scores & performance', allowed: true },
        { action: 'Access isolated student session dashboard', allowed: true }
      ]
    }
  };

  const LEXER_PRESETS = {
    control: `int score = 95;\n// Check threshold with lookahead\nif (score >= 90) {\n  return "Distinction";\n}`,
    operators: `int a = 10;\nint b = 20;\nwhile (a != b) {\n  if (a <= b) { a = a + 1; }\n  else { return a * b / 2; }\n}`,
    comments: `/* Multi-line comment\n   ignored by lexer */\nint year = 2026;\nreturn "Abhishek";`,
    error: `int broken = 42;\nreturn "unterminated string;`
  };

  let backendAvailable = false;
  let cachedHealth = null;
  let cachedProfile = FALLBACK_PROFILE;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  // Theme management
  function initTheme() {
    const root = document.documentElement;
    const btn = document.getElementById('theme-toggle');
    const icon = document.getElementById('theme-icon');
    const saved = localStorage.getItem('portfolio-theme');
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    const initial = saved || (prefersLight ? 'light' : 'dark');

    function applyTheme(theme) {
      root.setAttribute('data-theme', theme);
      localStorage.setItem('portfolio-theme', theme);
      if (btn && icon) {
        btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
        icon.textContent = theme === 'dark' ? '☀' : '☾';
      }
    }

    applyTheme(initial);
    btn?.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  // Mobile nav
  function initMobileNav() {
    const btn = document.getElementById('mobile-menu-btn');
    const nav = document.getElementById('mobile-nav');
    if (!btn || !nav) return;

    btn.addEventListener('click', () => {
      const open = nav.hidden;
      nav.hidden = !open;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.hidden = true;
        btn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Copy to clipboard buttons
  function initCopyButtons() {
    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const value = btn.getAttribute('data-copy');
        if (!value) return;
        try {
          await navigator.clipboard.writeText(value);
          showToast(`Copied: ${value}`);
        } catch {
          showToast(`Copy value: ${value}`);
        }
      });
    });
  }

  // Live API Inspector
  async function checkBackend() {
    const statusEl = document.getElementById('runtime-status');
    const badgeEl = document.getElementById('api-status-badge');
    const metaEl = document.getElementById('inspector-meta');
    try {
      const [healthRes, profileRes] = await Promise.all([
        fetch('/api/health', { headers: { Accept: 'application/json' } }),
        fetch('/api/profile', { headers: { Accept: 'application/json' } })
      ]);
      if (healthRes.ok && profileRes.ok) {
        cachedHealth = await healthRes.json();
        cachedProfile = await profileRes.json();
        backendAvailable = true;
        if (statusEl) {
          statusEl.innerHTML = `<span class="status-dot" aria-hidden="true"></span>Spring Boot • Java ${escapeHtml(cachedHealth.javaVersion)}`;
        }
        if (badgeEl) badgeEl.textContent = '200 OK • LIVE';
        if (metaEl) metaEl.textContent = `Connected to live Spring Boot WebMVC (${cachedHealth.javaVersion})`;
      } else {
        throw new Error('Non-OK response');
      }
    } catch {
      backendAvailable = false;
      cachedHealth = {
        status: 'UP (Static Mode)',
        service: 'Abhishek Kumar Giri — Portfolio',
        note: 'Run ./gradlew bootRun for live Java 25 REST endpoints'
      };
      if (statusEl) {
        statusEl.innerHTML = '<span class="status-dot" aria-hidden="true"></span>Interactive Mode';
      }
      if (badgeEl) badgeEl.textContent = '200 OK • STATIC';
      if (metaEl) metaEl.textContent = 'Embedded JSON mode (start Spring Boot for live JVM API)';
    }
    renderInspectorTab(document.querySelector('.tab-btn.active')?.dataset.inspectorTab || 'profile');
  }

  function renderInspectorTab(tab) {
    const output = document.getElementById('inspector-output');
    if (!output) return;
    let payload = cachedProfile;
    if (tab === 'health') payload = cachedHealth;
    if (tab === 'stack') payload = STACK_SUMMARY;
    output.textContent = JSON.stringify(payload, null, 2);
  }

  function initInspector() {
    const tabs = document.querySelectorAll('[data-inspector-tab]');
    tabs.forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        tabs.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        tabBtn.classList.add('active');
        tabBtn.setAttribute('aria-selected', 'true');
        renderInspectorTab(tabBtn.dataset.inspectorTab);
      });
    });

    document.getElementById('refresh-inspector-btn')?.addEventListener('click', () => {
      checkBackend();
      showToast('Refreshed API inspector');
    });
  }

  // Client-side JS fallback mirror of Abhishek's Java Lexer
  function clientLex(source) {
    const keywords = new Set(['int', 'if', 'else', 'while', 'return']);
    const delimiters = new Set(['(', ')', '{', '}', ';', ',']);
    const tokens = [];
    let i = 0;
    let line = 1;
    let col = 1;

    const peek = () => (i < source.length ? source[i] : '\0');
    const peekNext = () => (i + 1 < source.length ? source[i + 1] : '\0');
    const advance = () => {
      const ch = source[i++];
      if (ch === '\n') {
        line += 1;
        col = 1;
      } else {
        col += 1;
      }
      return ch;
    };

    while (i < source.length) {
      const c = peek();
      if (/\s/.test(c)) {
        advance();
        continue;
      }
      if (c === '/' && peekNext() === '/') {
        while (i < source.length && peek() !== '\n') advance();
        continue;
      }
      if (c === '/' && peekNext() === '*') {
        const sLine = line;
        const sCol = col;
        advance();
        advance();
        let closed = false;
        while (i < source.length) {
          if (peek() === '*' && peekNext() === '/') {
            advance();
            advance();
            closed = true;
            break;
          }
          advance();
        }
        if (!closed) {
          return { tokens: [], error: { message: `Unterminated multi-line comment (line ${sLine}, col ${sCol})`, line: sLine, column: sCol }, engine: 'Client Fallback Lexer' };
        }
        continue;
      }

      const tLine = line;
      const tCol = col;

      if (c === '"') {
        let str = advance();
        while (i < source.length && peek() !== '"') {
          if (peek() === '\n') {
            return { tokens: [], error: { message: `Unterminated string literal (line ${tLine}, col ${tCol})`, line: tLine, column: tCol }, engine: 'Client Fallback Lexer' };
          }
          if (peek() === '\\' && peekNext() !== '\0') str += advance();
          str += advance();
        }
        if (i >= source.length) {
          return { tokens: [], error: { message: `Unterminated string literal (line ${tLine}, col ${tCol})`, line: tLine, column: tCol }, engine: 'Client Fallback Lexer' };
        }
        str += advance();
        tokens.push({ type: 'STRING_LITERAL', lexeme: str, line: tLine, column: tCol });
        continue;
      }

      if (/[0-9]/.test(c)) {
        let num = '';
        while (i < source.length && /[0-9]/.test(peek())) num += advance();
        tokens.push({ type: 'INT_LITERAL', lexeme: num, line: tLine, column: tCol });
        continue;
      }

      if (/[A-Za-z_]/.test(c)) {
        let ident = '';
        while (i < source.length && /[A-Za-z0-9_]/.test(peek())) ident += advance();
        tokens.push({ type: keywords.has(ident) ? 'KEYWORD' : 'IDENTIFIER', lexeme: ident, line: tLine, column: tCol });
        continue;
      }

      if (delimiters.has(c)) {
        tokens.push({ type: 'DELIMITER', lexeme: advance(), line: tLine, column: tCol });
        continue;
      }

      if ('+-*/=!<>'.includes(c)) {
        const first = advance();
        if ('=!<>'.includes(first) && peek() === '=') {
          tokens.push({ type: 'OPERATOR', lexeme: first + advance(), line: tLine, column: tCol });
        } else if (first === '!') {
          return { tokens: [], error: { message: `Unexpected character '!' (expected '!=') (line ${tLine}, col ${tCol})`, line: tLine, column: tCol }, engine: 'Client Fallback Lexer' };
        } else {
          tokens.push({ type: 'OPERATOR', lexeme: first, line: tLine, column: tCol });
        }
        continue;
      }

      return { tokens: [], error: { message: `Unexpected character '${c}' (line ${tLine}, col ${tCol})`, line: tLine, column: tCol }, engine: 'Client Fallback Lexer' };
    }

    tokens.push({ type: 'EOF', lexeme: '<EOF>', line, column: col });
    return { tokens, error: null, engine: 'Client Fallback Lexer' };
  }

  async function runLexer(source) {
    try {
      const res = await fetch('/api/lexer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ source })
      });
      if (res.ok) return await res.json();
    } catch {
      // fall back below
    }
    return clientLex(source);
  }

  function initLexerSandbox() {
    const sourceEl = document.getElementById('lexer-source');
    const outputEl = document.getElementById('lexer-output');
    const summaryEl = document.getElementById('lexer-summary');
    const engineEl = document.getElementById('lexer-engine-badge');
    const runBtn = document.getElementById('run-lexer-btn');
    const presets = document.querySelectorAll('[data-lexer-preset]');

    async function execute() {
      const data = await runLexer(sourceEl.value);
      if (engineEl) engineEl.textContent = `Engine: ${data.engine}`;

      outputEl.innerHTML = '';
      if (data.error) {
        const errDiv = document.createElement('div');
        errDiv.className = 'lexer-error-box';
        errDiv.textContent = `LexerException: ${data.error.message}`;
        outputEl.appendChild(errDiv);
        summaryEl.textContent = `Exception at L${data.error.line}:C${data.error.column}`;
        return;
      }

      data.tokens.forEach((tok) => {
        const chip = document.createElement('span');
        chip.className = `token-chip tok-${tok.type}`;

        const typeSpan = document.createElement('span');
        typeSpan.className = 'token-type';
        typeSpan.textContent = tok.type;

        const lexSpan = document.createElement('span');
        lexSpan.textContent = tok.lexeme;

        const coordSpan = document.createElement('span');
        coordSpan.className = 'token-coord';
        coordSpan.textContent = `${tok.line}:${tok.column}`;

        chip.append(typeSpan, lexSpan, coordSpan);
        outputEl.appendChild(chip);
      });
      summaryEl.textContent = `${data.tokens.length} tokens emitted`;
    }

    presets.forEach((btn) => {
      btn.addEventListener('click', () => {
        presets.forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        sourceEl.value = LEXER_PRESETS[btn.dataset.lexerPreset] || '';
        execute();
      });
    });

    runBtn?.addEventListener('click', execute);
    execute();
  }

  // StudyTrack RBAC Simulator
  function initRbacSimulator() {
    const roleBtns = document.querySelectorAll('[data-role]');
    const viewEl = document.getElementById('arch-view');
    const filterEl = document.getElementById('arch-filter');
    const matrixEl = document.getElementById('rbac-matrix');

    function renderRole(roleKey) {
      const config = RBAC_ROLES[roleKey];
      if (!config || !matrixEl) return;
      if (viewEl) viewEl.textContent = config.view;
      if (filterEl) filterEl.textContent = config.session;

      matrixEl.innerHTML = '';
      config.permissions.forEach((perm) => {
        const row = document.createElement('div');
        row.className = 'rbac-row';

        const label = document.createElement('span');
        label.textContent = perm.action;

        const badge = document.createElement('span');
        badge.className = `rbac-status ${perm.allowed ? 'rbac-allow' : 'rbac-deny'}`;
        badge.textContent = perm.allowed ? 'ALLOW' : '403 DENY';

        row.append(label, badge);
        matrixEl.appendChild(row);
      });
    }

    roleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        roleBtns.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        renderRole(btn.dataset.role);
      });
    });

    renderRole('super_admin');
  }

  // Projects grid + modal
  function initProjects() {
    const grid = document.getElementById('projects-grid');
    const filters = document.querySelectorAll('[data-project-filter]');
    const dialog = document.getElementById('project-dialog');
    const dialogTitle = document.getElementById('project-dialog-title');
    const dialogBadge = document.getElementById('project-dialog-badge');
    const dialogBody = document.getElementById('project-dialog-body');
    const closeBtn = document.getElementById('close-project-dialog');

    function openProjectModal(project) {
      if (!dialog) return;
      dialogBadge.textContent = project.badge;
      dialogTitle.textContent = project.title;

      const modulesHtml = project.architecture.modules
        .map((m) => `<li>${escapeHtml(m)}</li>`)
        .join('');
      const techHtml = project.tech
        .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
        .join('');

      dialogBody.innerHTML = `
        <p>${escapeHtml(project.architecture.overview)}</p>
        <h4>Core Modules &amp; Engineering Notes</h4>
        <ul class="detail-list">${modulesHtml}</ul>
        <h4>Technology Stack</h4>
        <div class="tag-list">${techHtml}</div>
        <div class="project-actions" style="margin-top: 1.2rem;">
          <a href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">View Source on GitHub ↗</a>
          ${project.live ? `<a href="${escapeHtml(project.live)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Open Live Deployment ↗</a>` : ''}
        </div>
      `;
      dialog.showModal();
    }

    function renderProjects(filter) {
      if (!grid) return;
      const list = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
      grid.innerHTML = '';

      list.forEach((project) => {
        const card = document.createElement('article');
        card.className = 'project-card';

        const bulletsHtml = project.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('');
        const techHtml = project.tech.slice(0, 7).map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join('');
        const extraCount = project.tech.length > 7 ? `<span class="tech-tag">+${project.tech.length - 7} more</span>` : '';

        card.innerHTML = `
          <div class="project-top">
            <div>
              <span class="badge ${project.badgeTone}">${escapeHtml(project.badge)}</span>
              <h3>${escapeHtml(project.title)}</h3>
            </div>
          </div>
          <p class="project-summary">${escapeHtml(project.summary)}</p>
          <ul class="detail-list">${bulletsHtml}</ul>
          <div class="tag-list">${techHtml}${extraCount}</div>
          <div class="project-actions">
            <button type="button" class="btn btn-primary btn-sm" data-inspect-id="${escapeHtml(project.id)}">Inspect Architecture</button>
            <a href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">GitHub ↗</a>
            ${project.live ? `<a href="${escapeHtml(project.live)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Live App ↗</a>` : ''}
          </div>
        `;
        grid.appendChild(card);
      });

      grid.querySelectorAll('[data-inspect-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const found = PROJECTS.find((p) => p.id === btn.dataset.inspectId);
          if (found) openProjectModal(found);
        });
      });
    }

    filters.forEach((btn) => {
      btn.addEventListener('click', () => {
        filters.forEach((f) => f.classList.remove('active'));
        btn.classList.add('active');
        renderProjects(btn.dataset.projectFilter);
      });
    });

    closeBtn?.addEventListener('click', () => dialog?.close());
    dialog?.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });

    renderProjects('all');
  }

  // Skills filter & search
  function initSkills() {
    const grid = document.getElementById('skills-grid');
    const searchEl = document.getElementById('skill-search');
    const catBtns = document.querySelectorAll('[data-skill-cat]');
    let currentCat = 'all';
    let currentQuery = '';

    function render() {
      if (!grid) return;
      const q = currentQuery.trim().toLowerCase();
      const filtered = SKILL_GROUPS.filter((group) => {
        const matchesCat = currentCat === 'all' || group.category === currentCat;
        const matchesQuery = !q
          || group.title.toLowerCase().includes(q)
          || group.items.some((item) => item.toLowerCase().includes(q));
        return matchesCat && matchesQuery;
      });

      grid.innerHTML = '';
      if (!filtered.length) {
        grid.innerHTML = '<p class="text-muted">No matching skills found. Try clearing the search filter.</p>';
        return;
      }

      filtered.forEach((group) => {
        const card = document.createElement('article');
        card.className = 'skill-card';
        const itemsHtml = group.items
          .filter((item) => !q || item.toLowerCase().includes(q) || group.title.toLowerCase().includes(q))
          .map((item) => `<span class="skill-pill">${escapeHtml(item)}</span>`)
          .join('');
        card.innerHTML = `
          <h3>
            <span>${escapeHtml(group.title)}</span>
            <span class="mono text-muted" style="font-size: 0.72rem;">${escapeHtml(group.count)}</span>
          </h3>
          <div>${itemsHtml}</div>
        `;
        grid.appendChild(card);
      });
    }

    catBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        catBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        currentCat = btn.dataset.skillCat;
        render();
      });
    });

    searchEl?.addEventListener('input', (e) => {
      currentQuery = e.target.value;
      render();
    });

    render();
  }

  // Contact form with real Spring Boot SMTP + FormSubmit HTTPS fallback + mailto
  function initContactForm() {
    const form = document.getElementById('contact-form');
    const statusEl = document.getElementById('contact-status');
    const submitBtn = document.getElementById('contact-submit-btn');
    const mailtoBtn = document.getElementById('open-mailto-btn');
    if (!form || !statusEl) return;

    function buildMailtoUrl(payload) {
      const subject = encodeURIComponent(payload.subject || 'Portfolio Inquiry');
      const body = encodeURIComponent(
        `Hi Abhishek,\n\n${payload.message}\n\nBest regards,\n${payload.name}\n${payload.email}`
      );
      return `mailto:abhishekgoswami9292@gmail.com?subject=${subject}&body=${body}`;
    }

    mailtoBtn?.addEventListener('click', () => {
      const payload = {
        name: form.name.value.trim() || 'Visitor',
        email: form.email.value.trim() || '',
        subject: form.subject.value.trim() || 'Portfolio Inquiry',
        message: form.message.value.trim() || 'Hi Abhishek, I viewed your portfolio and would like to connect.'
      };
      window.location.href = buildMailtoUrl(payload);
    });

    async function sendViaFormSubmit(payload) {
      const res = await fetch('https://formsubmit.co/ajax/abhishekgoswami9292@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          _subject: `[Portfolio] ${payload.subject || 'New Inquiry'} — ${payload.name}`,
          _replyto: payload.email,
          _template: 'table',
          message: payload.message
        })
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || result.success === 'false' || result.success === false) {
        throw new Error(result.message || 'Email relay could not deliver right now.');
      }
      return result;
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      statusEl.className = 'form-status';
      statusEl.textContent = '';

      const payload = {
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        subject: form.subject.value.trim() || 'Portfolio Inquiry',
        message: form.message.value.trim()
      };

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!payload.name || !emailRegex.test(payload.email) || !payload.message) {
        statusEl.classList.add('error');
        statusEl.textContent = 'Please enter your name, a valid email address, and a message.';
        return;
      }

      submitBtn.disabled = true;
      statusEl.textContent = 'Sending your email…';

      let refId = null;
      let deliveredBySmtp = false;

      if (backendAvailable) {
        try {
          const res = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          const data = await res.json();
          if (res.ok && data.ok) {
            refId = data.referenceId;
            deliveredBySmtp = data.deliveredVia === 'smtp';
          }
        } catch {
          // Fall through to HTTPS relay
        }
      }

      if (deliveredBySmtp) {
        statusEl.textContent = `Email sent to abhishekgoswami9292@gmail.com! (Ref: ${refId})`;
        form.reset();
        showToast(`Email sent (${refId})`);
        submitBtn.disabled = false;
        return;
      }

      const isLocalOrigin = ['localhost', '127.0.0.1', ''].includes(window.location.hostname);
      if (isLocalOrigin && refId) {
        statusEl.textContent = `Message saved (${refId}). Click "Open Email App ↗" to send it from your email client.`;
        showToast(`Message saved (${refId})`);
        submitBtn.disabled = false;
        return;
      }

      try {
        await sendViaFormSubmit(payload);
        statusEl.textContent = refId
          ? `Email sent to abhishekgoswami9292@gmail.com! (Ref: ${refId})`
          : 'Email sent directly to abhishekgoswami9292@gmail.com!';
        form.reset();
        showToast('Email sent successfully!');
      } catch (err) {
        statusEl.classList.add('error');
        const reason = err?.message ? `${escapeHtml(err.message)} ` : '';
        statusEl.innerHTML = `${reason}<a href="${escapeHtml(buildMailtoUrl(payload))}" style="color: inherit; text-decoration: underline; font-weight: 600;">Click here to send via your Email App</a>.`;
      } finally {
        submitBtn.disabled = false;
      }
    });
  }

  // Interactive Command Console (Ctrl+K)
  function initTerminal() {
    const dialog = document.getElementById('terminal-dialog');
    const openBtn = document.getElementById('open-terminal-btn');
    const closeBtn = document.getElementById('close-terminal-btn');
    const logEl = document.getElementById('terminal-log');
    const form = document.getElementById('terminal-form');
    const input = document.getElementById('terminal-input');
    if (!dialog || !logEl || !form || !input) return;

    function appendLine(text, cls) {
      const div = document.createElement('div');
      div.className = cls;
      div.textContent = text;
      logEl.appendChild(div);
      logEl.scrollTop = logEl.scrollHeight;
    }

    function printBanner() {
      appendLine('Abhishek Kumar Giri — Interactive Backend Console (type "help" for commands)', 'term-out');
    }

    function openTerminal() {
      if (!logEl.childElementCount) printBanner();
      dialog.showModal();
      input.focus();
    }

    openBtn?.addEventListener('click', openTerminal);
    closeBtn?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (dialog.open) dialog.close();
        else openTerminal();
      }
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const raw = input.value.trim();
      if (!raw) return;
      appendLine(`$ ${raw}`, 'term-cmd');
      input.value = '';

      const [cmd, ...rest] = raw.split(/\s+/);
      const arg = rest.join(' ');
      const c = cmd.toLowerCase();

      if (c === 'help') {
        appendLine([
          'Available commands:',
          '  whoami          - Profile summary & academic credentials',
          '  projects        - List featured Java & backend projects',
          '  skills          - Core Java, Spring, DB, Cloud toolkit',
          '  experience      - Tripnova, VaultOfCodes, SkillCraft',
          '  certs           - AWS, Columbia University, Cisco certifications',
          '  health          - Query /api/health JVM status',
          '  lexer <code>    - Tokenize inline snippet via Java Lexer',
          '  goto <section>  - Jump to workbench | projects | experience | skills | credentials | contact',
          '  theme           - Toggle dark / light theme',
          '  clear           - Clear console output'
        ].join('\n'), 'term-out');
      } else if (c === 'whoami') {
        appendLine('Abhishek Kumar Giri — Java Backend Developer | B.Tech CSE @ GL Bajaj (CGPA: 8.0075/10)\nFounder @ Tripnova | GSSoC 2026 | 800+ DSA problems solved\nLeetCode & Codeforces: Pathdeveloper | CodeChef: glbitm_287\nEmail: abhishekgoswami9292@gmail.com | GitHub: github.com/abhi123-alt', 'term-out');
      } else if (c === 'projects') {
        appendLine(PROJECTS.map((p, idx) => `${idx + 1}. ${p.title} [${p.tech.slice(0, 4).join(', ')}] — ${p.summary}`).join('\n'), 'term-out');
      } else if (c === 'skills') {
        appendLine('Java, C, SQL, JavaScript | Spring Boot, Spring MVC, Spring Security, Servlets/JSP | JDBC, HikariCP, JPA, Hibernate | MySQL, PostgreSQL, Neon DB, Redis | Docker, Maven, Gradle, AWS', 'term-out');
      } else if (c === 'experience') {
        appendLine('• Founder @ Tripnova (Pre-launch travel companion & safety startup)\n• Java Developer Intern @ VaultOfCodes (Library Management System, OOP, Collections, DSA)\n• Web Development Intern @ SkillCraft Technology (Responsive HTML/CSS/JS mini-projects)', 'term-out');
      } else if (c === 'certs') {
        appendLine('• AWS Cloud Fundamentals (Amazon Web Services)\n• Prompt Engineering (Columbia University)\n• Data Analytics Essentials, Applying Modern AI in Customer Reviews, Modern AI (Cisco)', 'term-out');
      } else if (c === 'health') {
        appendLine(JSON.stringify(cachedHealth, null, 2), 'term-out');
      } else if (c === 'lexer') {
        if (!arg) {
          appendLine('Usage: lexer int x = 42;', 'term-err');
        } else {
          const res = await runLexer(arg);
          if (res.error) appendLine(`LexerException: ${res.error.message}`, 'term-err');
          else appendLine(res.tokens.map((t) => `[${t.type} "${t.lexeme}" @ ${t.line}:${t.column}]`).join(' '), 'term-out');
        }
      } else if (c === 'goto') {
        const target = document.getElementById(arg.toLowerCase());
        if (target) {
          dialog.close();
          target.scrollIntoView({ behavior: 'smooth' });
        } else {
          appendLine('Unknown section. Try: workbench, projects, experience, skills, credentials, contact', 'term-err');
        }
      } else if (c === 'theme') {
        document.getElementById('theme-toggle')?.click();
        appendLine(`Theme switched to ${document.documentElement.getAttribute('data-theme')}`, 'term-out');
      } else if (c === 'clear') {
        logEl.innerHTML = '';
        printBanner();
      } else {
        appendLine(`Command not found: ${cmd}. Type "help" to list commands.`, 'term-err');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileNav();
    initCopyButtons();
    initInspector();
    checkBackend();
    initLexerSandbox();
    initRbacSimulator();
    initProjects();
    initSkills();
    initContactForm();
    initTerminal();
  });
})();
