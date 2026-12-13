/**
 * CYBERPUNK 2088 // MAIN JAVASCRIPT ENGINE
 * System: DH101 Cyber Portal & Resume Dossier
 */

(function () {
  'use strict';

  // --- AUDIO SYNTHESIZER (Web Audio API) ---
  let audioCtx = null;
  let soundEnabled = false;

  function initAudio() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = new AudioContext();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playCyberBeep(freq = 880, type = 'sine', duration = 0.08) {
    if (!soundEnabled || !audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
      console.warn('Audio play error', e);
    }
  }

  function playTabSound() {
    playCyberBeep(640, 'triangle', 0.06);
    setTimeout(() => playCyberBeep(960, 'sine', 0.08), 50);
  }

  function playClickSound() {
    playCyberBeep(1200, 'square', 0.04);
  }

  // --- CLOCK CONTROLLER ---
  function updateClock() {
    const clockEl = document.getElementById('live-clock');
    if (!clockEl) return;
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    clockEl.textContent = `${h}:${m}:${s} LOC`;
  }

  // --- TOGGLE CONTROLS ---
  function setupControls() {
    const audioToggleBtn = document.getElementById('btn-toggle-sound');
    const scanlinesToggleBtn = document.getElementById('btn-toggle-scanlines');
    const scanlinesOverlay = document.getElementById('scanlines-overlay');

    if (audioToggleBtn) {
      audioToggleBtn.addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        if (soundEnabled) {
          initAudio();
          audioToggleBtn.classList.add('active');
          audioToggleBtn.innerHTML = '🔊 SFX: ON';
          playTabSound();
        } else {
          audioToggleBtn.classList.remove('active');
          audioToggleBtn.innerHTML = '🔇 SFX: OFF';
        }
      });
    }

    if (scanlinesToggleBtn && scanlinesOverlay) {
      scanlinesToggleBtn.addEventListener('click', () => {
        playClickSound();
        const isDisabled = scanlinesOverlay.classList.toggle('disabled');
        scanlinesToggleBtn.classList.toggle('active', !isDisabled);
        scanlinesToggleBtn.innerHTML = isDisabled ? '📺 CRT: OFF' : '📺 CRT: ON';
      });
    }

    // Print Dossier trigger
    const printBtn = document.getElementById('btn-print-resume');
    if (printBtn) {
      printBtn.addEventListener('click', () => {
        playClickSound();
        window.print();
      });
    }
  }

  function setActiveCourseFilter(filter) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-filter') === filter);
    });
  }

  function switchView(targetViewId) {
    document.querySelectorAll('.view-section').forEach(view => {
      view.classList.toggle('active', view.id === targetViewId);
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active', link.getAttribute('data-target') === targetViewId);
    });

    if (targetViewId === 'resume-view') {
      animateSkillBars();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function navigateToCoursework(filter) {
    switchView('coursework-view');
    setActiveCourseFilter(filter);
    renderCoursework(filter);
    if (history.pushState) {
      history.pushState(null, null, '#' + filter);
    }
  }

  // --- NAVIGATION & VIEW ROUTER ---
  function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        playTabSound();
        const target = link.getAttribute('data-target');
        switchView(target);
        if (target === 'coursework-view') {
          setActiveCourseFilter('all');
          renderCoursework('all');
        }
        if (history.pushState) {
          history.pushState(null, null, '#' + target.replace('-view', ''));
        }
      });
    });

    function showRouteFromHash() {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'makes' || hash === 'reflections' || hash === 'pages') {
      switchView('coursework-view');
      setActiveCourseFilter(hash);
      renderCoursework(hash);
      } else if (hash === 'coursework') {
      switchView('coursework-view');
      setActiveCourseFilter('all');
      renderCoursework('all');
      } else if (hash === 'resume' || hash === 'terminal') {
      switchView(hash + '-view');
      } else {
      switchView('home-view');
      }
    }

    window.addEventListener('popstate', showRouteFromHash);
    showRouteFromHash();
  }

  // --- RESUME RENDERING ---
  function renderResume() {
    const data = window.RESUME_DATA;
    if (!data) {
      const fallback = '<p>Interactive resume details are unavailable. <a href="pages/resume.md">Open the resume document</a>.</p>';
      ['timeline-container', 'projects-container', 'skills-container', 'education-container'].forEach(id => {
        const container = document.getElementById(id);
        if (container) container.innerHTML = fallback;
      });
      return;
    }

    // Profile Details
    const nameEl = document.getElementById('dossier-name-text');
    const titleEl = document.getElementById('dossier-title-text');
    const summaryEl = document.getElementById('dossier-summary-text');
    const emailEl = document.getElementById('dossier-email');
    const githubEl = document.getElementById('dossier-github');
    const linkedinEl = document.getElementById('dossier-linkedin');
    const locationEl = document.getElementById('dossier-location');

    if (nameEl) nameEl.innerHTML = `${data.profile.name} <span>// CV</span>`;
    if (titleEl) titleEl.textContent = data.profile.title;
    if (summaryEl) summaryEl.textContent = data.profile.summary;
    if (emailEl) {
      emailEl.textContent = data.profile.email;
      emailEl.href = `mailto:${data.profile.email}`;
    }
    if (githubEl) {
      githubEl.textContent = 'GitHub: eumenes78';
      githubEl.href = data.profile.github;
    }
    if (linkedinEl) {
      linkedinEl.href = data.profile.linkedin;
    }
    if (locationEl) {
      locationEl.textContent = data.profile.location;
    }

    // Timeline (Experience)
    const timelineContainer = document.getElementById('timeline-container');
    if (timelineContainer && data.experience) {
      timelineContainer.innerHTML = data.experience.map(item => `
        <div class="timeline-item">
          <div class="timeline-header">
            <div>
              <div class="timeline-role">${escapeHtml(item.role)}</div>
              <div class="timeline-company">${escapeHtml(item.company)}</div>
            </div>
            <div class="timeline-date">${escapeHtml(item.period)}</div>
          </div>
          <div class="timeline-body">
            <ul>
              ${item.description.map(bullet => `<li>${escapeHtml(bullet)}</li>`).join('')}
            </ul>
          </div>
          <div class="timeline-tags">
            ${item.tags.map(tag => `<span class="tech-tag">${escapeHtml(tag)}</span>`).join('')}
          </div>
        </div>
      `).join('');
    }

    // Skills Matrix
    const skillsContainer = document.getElementById('skills-container');
    if (skillsContainer && data.skillCategories) {
      skillsContainer.innerHTML = data.skillCategories.map(cat => `
        <div class="cyber-card">
          <div class="cyber-card-title">
            ${escapeHtml(cat.name)}
            <span>${escapeHtml(cat.code)}</span>
          </div>
          ${cat.skills.map(s => `
            <div class="skill-bar-item">
              <div class="skill-label-row">
                <span>${escapeHtml(s.name)}</span>
                <span class="skill-pct">${s.level}%</span>
              </div>
              <div class="skill-track">
                <div class="skill-fill" data-pct="${s.level}"></div>
              </div>
            </div>
          `).join('')}
        </div>
      `).join('');
    }

    // Education
    const educationContainer = document.getElementById('education-container');
    if (educationContainer && data.education) {
      educationContainer.innerHTML = data.education.map(edu => `
        <div class="edu-item">
          <div class="edu-degree">${escapeHtml(edu.degree)}</div>
          <div class="edu-school">${escapeHtml(edu.institution)}</div>
          <div class="edu-meta">${escapeHtml(edu.period)}</div>
          <div class="edu-desc">${escapeHtml(edu.details)}</div>
        </div>
      `).join('');
    }

    // Projects
    const projectsContainer = document.getElementById('projects-container');
    if (projectsContainer && data.projects) {
      projectsContainer.innerHTML = data.projects.map(proj => `
        <div class="project-card">
          <div>
            <div class="project-top">
              <span class="project-category">${escapeHtml(proj.category)}</span>
            </div>
            <div class="project-name">${escapeHtml(proj.title)}</div>
            <div class="project-desc">${escapeHtml(proj.desc)}</div>
          </div>
          <div>
            <div class="timeline-tags" style="border: none; padding-top: 0; margin-bottom: 12px;">
              ${proj.tags.map(t => `<span class="tech-tag">${escapeHtml(t)}</span>`).join('')}
            </div>
            <div class="project-links">
              <a href="${escapeHtml(proj.demoUrl)}" class="project-action-link" data-link="${escapeHtml(proj.demoUrl)}">⚡ VIEW_PROJECT</a>
              <a href="${escapeHtml(proj.repoUrl)}" target="_blank" rel="noopener">📂 SOURCE_REPO</a>
            </div>
          </div>
        </div>
      `).join('');

      // Add handler to internal demo links like #coursework
      projectsContainer.querySelectorAll('.project-action-link').forEach(link => {
        link.addEventListener('click', (e) => {
          const target = link.getAttribute('data-link');
          if (target.startsWith('#')) {
            e.preventDefault();
            const viewTarget = target === '#coursework' ? 'coursework-view' : target === '#makes' ? 'coursework-view' : 'resume-view';
            const navBtn = document.querySelector(`.nav-link[data-target="${viewTarget}"]`);
            if (navBtn) navBtn.click();
          }
        });
      });
    }
  }

  function animateSkillBars() {
    setTimeout(() => {
      document.querySelectorAll('.skill-fill').forEach(fill => {
        const pct = fill.getAttribute('data-pct') || '0';
        fill.style.width = pct + '%';
      });
    }, 150);
  }

  // --- DH101 COURSE ARCHIVES SETUP ---
  const COURSE_ITEMS = [
    // Makes
    { type: 'make', week: '01', title: 'Week 1 – Reverse Engineering', file: 'makes/week01.md', subtitle: 'Analyzing AI Making' },
    { type: 'make', week: '03', title: 'Week 3 Make', file: 'makes/week03.md', subtitle: 'Digital Fabrication & Code' },
    { type: 'make', week: '04', title: 'Week 4 Make', file: 'makes/week04.md', subtitle: 'Corpora & Text Mining' },
    { type: 'make', week: '05', title: 'Week 5 Make', file: 'makes/week05.md', subtitle: 'Spatial Data & Mapping' },
    { type: 'make', week: '06', title: 'Week 6 Make', file: 'makes/week06.md', subtitle: 'Network Visualization' },
    { type: 'make', week: '07', title: 'Week 7 Make', file: 'makes/week07.md', subtitle: 'Data Modeling & Sound' },
    { type: 'make', week: '08', title: 'Week 8 Make', file: 'makes/week08.md', subtitle: 'Midterm Prototype' },
    { type: 'make', week: '09', title: 'Week 9 Make', file: 'makes/week09.md', subtitle: 'Interactive Narrative' },
    { type: 'make', week: '10', title: 'Week 10 Make', file: 'makes/week10.md', subtitle: 'Algorithmic Art' },
    { type: 'make', week: '11', title: 'Week 11 Make', file: 'makes/week11.md', subtitle: 'Critical Interface Design' },
    { type: 'make', week: '12', title: 'Week 12 Make', file: 'makes/week12.md', subtitle: 'Final Project Prototype' },
    { type: 'make', week: '13', title: 'Week 13 Make', file: 'makes/week13.md', subtitle: 'Final Synthesis & Deploy' },
    // Reflections
    { type: 'reflection', week: '01', title: 'Week 1 Reflection', file: 'reflections/week01.md', subtitle: 'Making in the Age of AI' },
    { type: 'reflection', week: '02', title: 'Week 2 Reflection', file: 'reflections/week02.md', subtitle: 'Humanistic Inquiry & Code' },
    { type: 'reflection', week: '03', title: 'Week 3 Reflection', file: 'reflections/week03.md', subtitle: 'Tools & Mediation' },
    { type: 'reflection', week: '04', title: 'Week 4 Reflection', file: 'reflections/week04.md', subtitle: 'Text Analysis Ethics' },
    { type: 'reflection', week: '05', title: 'Week 5 Reflection', file: 'reflections/week05.md', subtitle: 'Critical Cartography' },
    { type: 'reflection', week: '06', title: 'Week 6 Reflection', file: 'reflections/week06.md', subtitle: 'Nodes, Edges, & Power' },
    { type: 'reflection', week: '07', title: 'Week 7 Reflection', file: 'reflections/week07.md', subtitle: 'Sonification & Meaning' },
    { type: 'reflection', week: '08', title: 'Week 8 Reflection', file: 'reflections/week08.md', subtitle: 'Mid-Semester Insights' },
    { type: 'reflection', week: '09', title: 'Week 9 Reflection', file: 'reflections/week09.md', subtitle: 'Branching Realities' },
    { type: 'reflection', week: '10', title: 'Week 10 Reflection', file: 'reflections/week10.md', subtitle: 'Generative Boundaries' },
    { type: 'reflection', week: '11', title: 'Week 11 Reflection', file: 'reflections/week11.md', subtitle: 'Accessibility & Inclusion' },
    { type: 'reflection', week: '12', title: 'Week 12 Reflection', file: 'reflections/week12.md', subtitle: 'Peer Feedback & Iteration' },
    { type: 'reflection', week: '13', title: 'Week 13 Reflection', file: 'reflections/week13.md', subtitle: 'Final Humanities Reflection' },
    // Core Pages
    { type: 'page', week: 'PG', title: 'About Me', file: 'pages/about.md', subtitle: 'Bio & Research Interests' },
    { type: 'page', week: 'PG', title: 'How I Use AI', file: 'pages/how-i-use-ai.md', subtitle: 'Ethical AI Manifesto' },
    { type: 'page', week: 'PG', title: 'Accessibility Protocol', file: 'pages/accessibility.md', subtitle: 'Universal Design Commitment' },
    { type: 'page', week: 'PG', title: 'Sustainability', file: 'pages/sustainability.md', subtitle: 'Green Computing Principles' },
    { type: 'page', week: 'PG', title: 'Markdown Guide', file: 'pages/markdown-guide.md', subtitle: 'Formatting Standards' },
    { type: 'page', week: 'PG', title: 'Resume Dossier', file: 'pages/resume.md', subtitle: 'Professional Profile' },
    { type: 'page', week: 'LOG', title: 'AI Exploration Log', file: 'ai-log/template-ai-log.md', subtitle: 'Interaction Records' }
  ];

  function renderCoursework(filter = 'all') {
    const grid = document.getElementById('course-cards-grid');
    if (!grid) return;

    const filtered = COURSE_ITEMS.filter(item => {
      if (filter === 'all') return true;
      if (filter === 'makes') return item.type === 'make';
      if (filter === 'reflections') return item.type === 'reflection';
      if (filter === 'pages') return item.type === 'page';
      return true;
    });

    grid.innerHTML = filtered.map(item => {
      const typeLabel = item.type === 'make' ? 'MAKE' : item.type === 'reflection' ? 'REFLECTION' : 'PROTOCOL';
      const weekLabel = item.week === 'PG' || item.week === 'LOG' ? item.week : `WEEK ${item.week}`;
      const isWeeklyEntry = item.type === 'make' || item.type === 'reflection';
      const cardTag = isWeeklyEntry ? 'a' : 'div';
      const cardAttributes = isWeeklyEntry
        ? `href="coursework.html?file=${encodeURIComponent(item.file)}"`
        : `data-file="${escapeHtml(item.file)}" data-title="${escapeHtml(item.title)}"`;
      return `
        <${cardTag} class="course-card" ${cardAttributes}>
          <div>
            <div class="card-week-badge">// ${typeLabel} // ${weekLabel}</div>
            <div class="card-title">${escapeHtml(item.title)}</div>
          </div>
          <div class="card-footer">
            <span>${escapeHtml(item.subtitle)}</span>
            <span class="card-action">OPEN ↗</span>
          </div>
        </${cardTag}>
      `;
    }).join('');

    // Core pages remain in the modal; weekly makes and reflections have standalone pages.
    grid.querySelectorAll('.course-card[data-file]').forEach(card => {
      card.addEventListener('click', () => {
        playClickSound();
        const file = card.getAttribute('data-file');
        const title = card.getAttribute('data-title');
        openMarkdownModal(file, title);
      });
    });
  }

  function setupFilterButtons() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        playClickSound();
        const filter = btn.getAttribute('data-filter');
        setActiveCourseFilter(filter);
        renderCoursework(filter);
        if (history.pushState) {
          history.pushState(null, null, '#' + (filter === 'all' ? 'coursework' : filter));
        }
      });
    });
  }

  function setupArchiveBranches() {
    document.querySelectorAll('.archive-branch-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        playClickSound();
        navigateToCoursework(btn.getAttribute('data-filter'));
      });
    });

    document.querySelectorAll('.home-feature-card').forEach(button => {
      button.addEventListener('click', () => {
        playClickSound();
        openMarkdownModal(button.dataset.homePageFile, button.dataset.homePageTitle);
      });
    });
  }

  function renderHomeWeekSliders() {
    ['make', 'reflection'].forEach(type => {
      const slider = document.querySelector(`[data-week-slider="${type}"]`);
      const items = COURSE_ITEMS.filter(item => item.type === type);
      if (!slider || items.length === 0) {
        console.error(`Unable to render the home ${type} slider.`);
        return;
      }

      const range = slider.querySelector('.home-week-slider-range');
      const nodes = slider.querySelector('.home-week-slider-nodes');
      const preview = slider.querySelector('.home-week-preview');
      if (!range || !nodes || !preview) {
        console.error(`The home ${type} slider is missing a required element.`);
        return;
      }

      range.min = '0';
      range.max = String(items.length - 1);
      range.value = '0';
      nodes.innerHTML = items.map((item, index) => `
        <a
          class="home-week-node${index === 0 ? ' is-current' : ''}"
          href="coursework.html?file=${encodeURIComponent(item.file)}"
          aria-label="Open Week ${Number(item.week)} ${type}"
          ${index === 0 ? 'aria-current="step"' : ''}
        >
          <span class="home-week-node-dot" aria-hidden="true"></span>
          <span class="home-week-node-label">${Number(item.week)}</span>
        </a>
      `).join('');
      const nodeLinks = Array.from(nodes.querySelectorAll('.home-week-node'));
      function selectWeek(index) {
        const selectedIndex = Math.max(0, Math.min(items.length - 1, index));
        const item = items[selectedIndex];
        const label = type === 'make' ? 'MAKE' : 'REFLECTION';
        range.value = String(selectedIndex);
        range.setAttribute('aria-valuetext', `Week ${Number(item.week)} ${label.toLowerCase()}`);

        nodeLinks.forEach((node, nodeIndex) => {
          node.classList.toggle('is-current', nodeIndex === selectedIndex);
          if (nodeIndex === selectedIndex) {
            node.setAttribute('aria-current', 'step');
          } else {
            node.removeAttribute('aria-current');
          }
        });

        preview.innerHTML = `
          <div class="home-week-preview-copy">
            <span class="home-week-preview-week">// ${label} // WEEK ${item.week}</span>
            <h4>${escapeHtml(item.title)}</h4>
            <p>${escapeHtml(item.subtitle)}</p>
          </div>
          <a class="home-week-preview-link" href="coursework.html?file=${encodeURIComponent(item.file)}">
            OPEN ${label} <span aria-hidden="true">↗</span>
          </a>
        `;
      }

      range.addEventListener('input', () => selectWeek(Number(range.value)));
      selectWeek(0);
    });
  }

  // Fallback map for local file:// protocol where fetch() may be blocked by browser CORS
  const LOCAL_FILE_FALLBACK = {
    'pages/about.md': '# About Me\n\nBruce // Digital Humanist & Creative Technologist.\n\nExploring computational pedagogy, AI ethics, and interactive cyberspace experiences.',
    'pages/how-i-use-ai.md': `# How I Use AI

My approach for using AI in the class was for assistance. Asside from assighnments that directly asked me to use AI, I typically used AI as a way to help me with finding research options, choosing from ideas for makes, and overall just being helpful to me. I wanted to have AI as an assistant rather than choosing to let it do all the work for me during my makes.

I used many different AI's throughout the semester, Like ChatGPT in order to help with any make that required generating images. Google Gemini for help on making my game. And lastly Copilot for help on making my website possible. I wanted to try and use all the different AI's possible to see how different they were from each other.`,
    'pages/accessibility.md': '# Web Accessibility Protocol\n\nThis site conforms to WCAG 2.1 AA accessibility guidelines, supporting high-contrast reading, screen reader semantic landmarks, and full keyboard navigation.',
    'pages/sustainability.md': `# Sustainability & Ethics

Reflect on environmental and ethical implications of AI.

The environment and ethical implications of AI are incredibly difficult to discuss. Every day people use AI and it gives companies the idea that AI is something that needs to progress more and more. Because of that the negative effects of AI become worse and worse since water, electricity, and air quality continues to worsen because of data centers and the continuous development for AI. THe ethical implications have to deal things like plagirsm since a lot of people complete work with AI, and sinc ethe AI get thier references from other people work it tends to lead to complications of people stealing work indirectly using AI. Ultimately, AI has many benefists but also has a lot of drawbacks that are almost never answered about. I have also tried my best to stop myself from using AI as much as possible, knowing how significant one singluar usage could be to the enviornment, I feel really guilty about the amount of usage that comes from me. This course has been incredibly eye opening to me and allowed me to understand the issues and how to stop them.`,
    'pages/markdown-guide.md': '# Markdown Guide\n\nStandardized repository guidelines for course documentation, formatting, and reflection submission.',
    'makes/week01.md': '# Week 1 – Reverse Engineering\n\n## The Artifact\nReverse engineering analysis of machine-generated systems.\n\n## Process Notes\nExplored prompt architectures, attribution matrices, and generative limits.',
    'reflections/week01.md': `# Week 1 Reflection

## Reflect 1: What counts as "making" in the age of AI? What might be gained/losed when machines participate in making?

When it comes to "Making" in the age of AI, I think it involves more than just creating something and having a complete product. It also involves the ideas, decisions, and effort that goes into creating something. That's what I think defines "Making". In Matt Ratto's view of critical making, he says that the process that goes into creating something is just as fundamental as the actual result. Making lets people learn exactly what they did to get to the product. When AI gets added into the equation there are both positive and negative effects. AI helps make creating more efficient and faster, while also bouncing ideas back and forth with the creator. Finally they give the creator tools to actually help create the product. The negative effects can have just as many drawbacks though. When creating the process involves trial and error, AI removes the ability to learn where they went wrong and how to fix it. Meaning if they do let the AI do the work then they lose the experience that allows them to replicate it. The reading also talks about how technology reflects the values and decisions of people who create things meaning it can't do things on their own. I think that AI is an incredibly helpful tool, but it shouldn't take away the human creativity and potential when it comes to "making" and instead should be used as a tool that helps people along with the process.`
  };

  function openMarkdownModal(filePath, title) {
    const modal = document.getElementById('markdown-modal');
    const modalTitle = document.getElementById('modal-title-text');
    const modalBody = document.getElementById('modal-body-content');

    if (!modal || !modalBody) return;

    modalTitle.textContent = title || filePath;
    modalBody.innerHTML = '<div style="color:var(--neon-cyan); font-family:var(--font-mono);">⚡ TRANSMITTING ARCHIVE PACKET: ' + escapeHtml(filePath) + '...</div>';
    modal.classList.add('open');

    // Attempt fetch
    fetch(filePath)
      .then(res => {
        if (!res.ok) throw new Error('Network response not ok: ' + res.status);
        return res.text();
      })
      .then(mdText => {
        modalBody.innerHTML = window.parseArchiveMarkdown(mdText);
      })
      .catch(err => {
        console.warn('Fetch failed, using local cache fallback if available:', err);
        if (LOCAL_FILE_FALLBACK[filePath]) {
          modalBody.innerHTML = window.parseArchiveMarkdown(LOCAL_FILE_FALLBACK[filePath]);
        } else {
          modalBody.innerHTML = `
            <div style="border-left: 3px solid var(--neon-pink); padding: 15px; background: rgba(255,0,85,0.08);">
              <h3 style="color:var(--neon-pink); margin-top:0;">DOCUMENT ARCHIVE: ${escapeHtml(filePath)}</h3>
              <p>File path in repository: <code>${escapeHtml(filePath)}</code></p>
              <p style="color:var(--text-muted); font-size:13px;">This file is ready for your content updates. Edit the markdown file in your DH101 repository, and it will render here automatically.</p>
            </div>
          `;
        }
      });
  }

  function setupModal() {
    const modal = document.getElementById('markdown-modal');
    const closeBtn = document.getElementById('modal-close-btn');

    if (closeBtn && modal) {
      closeBtn.addEventListener('click', () => {
        playClickSound();
        modal.classList.remove('open');
      });
    }

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          playClickSound();
          modal.classList.remove('open');
        }
      });
    }

    // Escape key listener
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
        modal.classList.remove('open');
      }
    });
  }

  // --- CYBERPUNK TERMINAL CLI ---
  function setupTerminal() {
    const terminalInput = document.getElementById('term-input');
    const terminalLog = document.getElementById('term-log');
    if (!terminalInput || !terminalLog) return;

    let history = [];
    let historyIdx = -1;

    function printToTerm(text, className = 'output') {
      const line = document.createElement('div');
      line.className = `terminal-line ${className}`;
      line.innerHTML = text;
      terminalLog.appendChild(line);
      terminalLog.scrollTop = terminalLog.scrollHeight;
    }

    function handleCommand(cmd) {
      const clean = cmd.trim().toLowerCase();
      if (!clean) return;

      printToTerm(`user@dh101:~$ ${escapeHtml(cmd)}`, 'command');
      playClickSound();

      switch (clean) {
        case 'help':
          printToTerm(`
Available commands:
  <span class="highlight">resume</span>       - Display resume dossier summary & switch to resume
  <span class="highlight">skills</span>       - List cyberware & technical proficiencies
  <span class="highlight">experience</span>   - Print recent career timeline
  <span class="highlight">education</span>    - Display academic credentials & honors
  <span class="highlight">dh101</span>        - Show course archive overview & switch to Coursework
  <span class="highlight">audio</span>        - Toggle sound synthesizer on/off
  <span class="highlight">clear</span>        - Clear the terminal console
  <span class="highlight">contact</span>      - Display transmission coordinates
  <span class="highlight">matrix</span>       - Display matrix cascade sequence
  <span class="highlight">whoami</span>       - Display identity of current terminal user
          `, 'output');
          break;

        case 'resume':
          printToTerm(`[DOSSIER ACTIVE] Switching to Cyber-Resume View...`, 'highlight');
          document.querySelector('.nav-link[data-target="resume-view"]').click();
          break;

        case 'skills':
          const cats = window.RESUME_DATA ? window.RESUME_DATA.skillCategories : [];
          let out = 'TECHNICAL PROFICIENCIES & CYBERWARE:\n';
          cats.forEach(c => {
            out += `\n[ ${c.name} ]\n`;
            c.skills.forEach(s => {
              const bars = '█'.repeat(Math.round(s.level / 10)) + '░'.repeat(10 - Math.round(s.level / 10));
              out += `  ${s.name.padEnd(32, ' ')} [${bars}] ${s.level}%\n`;
            });
          });
          printToTerm(`<pre style="margin:0; font-family:inherit; color:inherit;">${out}</pre>`, 'output');
          break;

        case 'experience':
          const exps = window.RESUME_DATA ? window.RESUME_DATA.experience : [];
          let expOut = 'MISSION & CAREER TIMELINE:\n';
          exps.forEach(e => {
            expOut += `\n▸ ${e.role} @ ${e.company} (${e.period})\n`;
            e.description.forEach(d => {
              expOut += `  - ${d}\n`;
            });
          });
          printToTerm(`<pre style="margin:0; font-family:inherit; color:inherit;">${expOut}</pre>`, 'output');
          break;

        case 'education':
          const edu = window.RESUME_DATA ? window.RESUME_DATA.education : [];
          let eduOut = 'ACADEMIC CREDENTIALS:\n';
          edu.forEach(ed => {
            eduOut += `\n🎓 ${ed.degree} // ${ed.institution} (${ed.period})\n   ${ed.details}\n`;
          });
          printToTerm(`<pre style="margin:0; font-family:inherit; color:inherit;">${eduOut}</pre>`, 'output');
          break;

        case 'dh101':
          printToTerm(`[COURSE HUB] Accessing DH101 Makes & Reflections...`, 'highlight');
          document.querySelector('.nav-link[data-target="coursework-view"]').click();
          break;

        case 'contact':
          const prof = window.RESUME_DATA ? window.RESUME_DATA.profile : {};
          printToTerm(`
TRANSMISSION CHANNELS:
  Email:    ${prof.email || 'bruce@example.com'}
  GitHub:   ${prof.github || 'https://github.com/eumenes78/DH101'}
  LinkedIn: ${prof.linkedin || 'https://linkedin.com/in/bruce'}
  Location: ${prof.location || 'Cyberspace'}
          `, 'highlight');
          break;

        case 'audio':
          document.getElementById('btn-toggle-sound').click();
          printToTerm(`Audio synthesizer toggled. State: ${soundEnabled ? 'ONLINE' : 'MUTED'}`);
          break;

        case 'clear':
          terminalLog.innerHTML = '';
          break;

        case 'whoami':
          printToTerm(`Identity: BRUCE // Clearance: LEVEL 5 ROOT // Node: DH101_CYBER_TERMINAL`);
          break;

        case 'matrix':
          printToTerm(`WAKE UP, NETRUNNER... The Matrix has you. Follow the neon stream.`, 'highlight');
          break;

        default:
          printToTerm(`Command not recognized: "${escapeHtml(clean)}". Type <span class="highlight">help</span> for a list of directives.`, 'error');
          break;
      }
    }

    terminalInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const cmd = terminalInput.value;
        if (cmd) {
          history.push(cmd);
          historyIdx = history.length;
          handleCommand(cmd);
          terminalInput.value = '';
        }
      } else if (e.key === 'ArrowUp') {
        if (history.length > 0 && historyIdx > 0) {
          historyIdx--;
          terminalInput.value = history[historyIdx];
        }
      } else if (e.key === 'ArrowDown') {
        if (history.length > 0 && historyIdx < history.length - 1) {
          historyIdx++;
          terminalInput.value = history[historyIdx];
        } else {
          historyIdx = history.length;
          terminalInput.value = '';
        }
      }
    });
  }

  // --- ESCAPE HELPER ---
  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function setupPasswordGate() {
    const form = document.getElementById('password-gate-form');
    const passwordInput = document.getElementById('site-password');
    const passwordError = document.getElementById('password-error');
    const passwordGate = document.getElementById('password-gate');
    const siteContent = document.getElementById('site-content');
    const acceptedPasswords = new Set([
      'AI',
      'Ai',
      'ai',
      'Artificial intelligence',
      'ARTIFICIAL INTELLIGENCE',
      'artificial Intelligence',
      'artificial intellegence'
    ]);

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      if (!acceptedPasswords.has(passwordInput.value)) {
        passwordError.textContent = 'ACCESS DENIED // PASSWORD NOT RECOGNIZED';
        passwordInput.setAttribute('aria-invalid', 'true');
        passwordInput.focus();
        return;
      }

      passwordError.textContent = '';
      passwordInput.removeAttribute('aria-invalid');
      passwordGate.hidden = true;
      siteContent.hidden = false;
    });
  }

  // --- INITIALIZATION ---
  document.addEventListener('DOMContentLoaded', () => {
    setupPasswordGate();
    setupControls();
    renderResume();
    renderCoursework('all');
    renderHomeWeekSliders();
    setupNavigation();
    setupFilterButtons();
    setupArchiveBranches();
    setupModal();
    setupTerminal();

    // Start live clock
    updateClock();
    setInterval(updateClock, 1000);

    // Trigger initial skill bar animation
    animateSkillBars();
  });

})();

