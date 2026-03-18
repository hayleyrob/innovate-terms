/**
 * InnovateTerms Embeddable Overlay
 * 
 * Usage — add to any website:
 * <script 
 *   src="https://your-domain.vercel.app/tos-overlay.js"
 *   data-tos-url="/terms"
 *   data-company="Your Company"
 *   data-api-base="https://your-domain.vercel.app"
 * ></script>
 * 
 * Then trigger with: window.InnovateTerms.open()
 * Listen for agreement: window.addEventListener('innovateterms:agreed', handler)
 */

(function () {
  'use strict';

  const SCRIPT_TAG = document.currentScript;
  const CONFIG = {
    tosUrl:     SCRIPT_TAG?.getAttribute('data-tos-url')     || '',
    company:    SCRIPT_TAG?.getAttribute('data-company')     || document.title || '',
    apiBase:    SCRIPT_TAG?.getAttribute('data-api-base')    || 'https://your-domain.vercel.app',
    buttonText: SCRIPT_TAG?.getAttribute('data-button-text') || 'View Terms of Service',
    autoInject: SCRIPT_TAG?.getAttribute('data-auto-inject') !== 'false',
    trigger:    SCRIPT_TAG?.getAttribute('data-trigger')     || 'manual', // 'auto' or 'manual'
  };

  // Expose config to the React app so it can use autoTosUrl / embedMode
  window.InnovateTermsConfig = {
    tosUrl:    CONFIG.tosUrl,
    company:   CONFIG.company,
    embedMode: true,
  };

  // ── Styles ────────────────────────────────────────────────────────────────
  const STYLES = `
    #it-overlay { position:fixed;inset:0;background:rgba(0,0,0,0.85);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;z-index:999999;padding:20px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif; }
    #it-modal { width:100%;max-width:880px;height:85vh;background:#18181b;border-radius:20px;border:1px solid #27272a;display:flex;flex-direction:column;overflow:hidden;color:#fff; }
    #it-header { padding:20px 28px;border-bottom:1px solid #27272a;display:flex;align-items:center;justify-content:space-between;flex-shrink:0; }
    #it-title { font-size:18px;font-weight:700;margin:0; }
    #it-subtitle { font-size:12px;color:#52525b;margin:2px 0 0; }
    #it-close { background:none;border:none;color:#71717a;cursor:pointer;padding:4px;font-size:20px;line-height:1; }
    #it-body { flex:1;display:flex;overflow:hidden; }
    #it-sidebar { width:200px;border-right:1px solid #27272a;overflow-y:auto;flex-shrink:0;padding:12px 0; }
    .it-nav-btn { width:100%;padding:12px 20px;display:flex;align-items:center;gap:10px;border:none;cursor:pointer;text-align:left;background:transparent;border-left:2px solid transparent;color:#71717a;font-size:14px;font-weight:500; }
    .it-nav-btn.active { background:#27272a;border-left-color:#3b82f6;color:#fff; }
    .it-dot { width:8px;height:8px;border-radius:50%;background:#3f3f46;flex-shrink:0;margin-left:auto; }
    .it-dot.done { background:#22c55e; }
    #it-content { flex:1;overflow-y:auto;padding:24px 28px; }
    .it-clause { background:#27272a;border-radius:12px;border:1px solid #3f3f46;margin-bottom:10px;cursor:pointer;overflow:hidden; }
    .it-clause-header { padding:14px 18px;display:flex;align-items:center;gap:12px; }
    .it-risk-dot { width:10px;height:10px;border-radius:50%;flex-shrink:0; }
    .it-clause-title { font-size:15px;font-weight:600;flex:1; }
    .it-clause-summary { font-size:13px;color:#71717a;margin-top:2px; }
    .it-badge { font-size:11px;font-weight:600;padding:3px 10px;border-radius:6px; }
    .it-clause-body { padding:0 18px 16px;border-top:1px solid #3f3f46;margin-top:0; }
    .it-plain { background:#1a1a1e;border-radius:10px;padding:14px;color:#d4d4d8;font-size:14px;line-height:1.65;margin-top:14px; }
    #it-footer { padding:16px 28px;border-top:1px solid #27272a;display:flex;justify-content:space-between;align-items:center;flex-shrink:0; }
    #it-progress { display:flex;align-items:center;gap:10px;font-size:13px;color:#71717a; }
    #it-progress-dots { display:flex;gap:6px; }
    .it-prog-dot { width:8px;height:8px;border-radius:50%;background:#3f3f46; }
    .it-prog-dot.done { background:#22c55e; }
    #it-agree-btn { padding:12px 28px;background:#3f3f46;color:#71717a;border:none;border-radius:12px;font-size:15px;font-weight:600;cursor:not-allowed; }
    #it-agree-btn.ready { background:#22c55e;color:#fff;cursor:pointer; }
    #it-mark-btn { width:100%;margin-top:16px;padding:14px;background:#27272a;color:#fff;border:1px solid #3f3f46;border-radius:12px;font-size:15px;font-weight:600;cursor:pointer; }
    #it-loading { display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:20px;padding:40px; }
    .it-spinner { width:48px;height:48px;border:2px solid #3f3f46;border-top-color:#3b82f6;border-radius:50%;animation:it-spin 1s linear infinite; }
    @keyframes it-spin { to { transform:rotate(360deg); } }
    #it-trigger { position:fixed;bottom:24px;right:24px;padding:12px 20px;background:#3b82f6;color:#fff;border:none;border-radius:12px;font-size:14px;font-weight:600;cursor:pointer;z-index:99998;box-shadow:0 4px 20px rgba(59,130,246,0.4); }
  `;

  const RISK = {
    safe:    { color:'#22c55e', bg:'rgba(34,197,94,0.15)',  label:'User Friendly' },
    neutral: { color:'#3b82f6', bg:'rgba(59,130,246,0.15)', label:'Standard' },
    caution: { color:'#f59e0b', bg:'rgba(245,158,11,0.15)', label:'Notable' },
    warning: { color:'#ef4444', bg:'rgba(239,68,68,0.15)',  label:'Read Carefully' },
  };

  // ── State ─────────────────────────────────────────────────────────────────
  let termsData = null;
  let activeSection = '';
  let reviewedSections = new Set();
  let expandedClause = '';

  // ── Fetch & analyze ───────────────────────────────────────────────────────
  async function fetchAndAnalyze() {
    showLoading('Fetching terms...');
    try {
      let text = '', company = CONFIG.company;

      if (CONFIG.tosUrl) {
        const url = CONFIG.tosUrl.startsWith('http')
          ? CONFIG.tosUrl
          : window.location.origin + CONFIG.tosUrl;

        const fetchRes = await fetch(`${CONFIG.apiBase}/api/fetch-tos`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url }),
        });
        const fetched = await fetchRes.json();
        console.log('fetch-tos result:', { ok: fetchRes.ok, textLength: fetched.text?.length, error: fetched.error });
        if (!fetchRes.ok) throw new Error(fetched.error);
        text = fetched.text;
        if (!company) company = fetched.company;
      }

      text = text.slice(0, 3000);
      showLoading('Analyzing with Claude AI...');

      const analyzeRes = await fetch(`${CONFIG.apiBase}/api/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, company }),
      });
      console.log('analyze response:', { status: analyzeRes.status, contentType: analyzeRes.headers.get('content-type') });

      const contentType = analyzeRes.headers.get('content-type') || '';

      if (contentType.includes('application/json')) {
        // Cached response
        const result = await analyzeRes.json();
        if (!analyzeRes.ok) throw new Error(result.error);
        termsData = result;
        activeSection = result.sections[0]?.id || '';
        renderTerms();
      } else {
        // Streaming SSE response
        const reader = analyzeRes.body.getReader();
        const decoder = new TextDecoder();

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split('\n');

          for (const line of lines) {
            if (!line.startsWith('data: ')) continue;
            try {
              const parsed = JSON.parse(line.slice(6));
              console.log('SSE event:', JSON.stringify(parsed));
              if (parsed.error) {
                console.error('Analyze error from server:', parsed);
                showError('Analysis failed — please try again');
                return;
              }
              if (parsed.done && parsed.result) {
                console.log('parsed.result:', JSON.stringify(parsed.result, null, 2));
                termsData = parsed.result;
                activeSection = parsed.result.sections[0]?.id || '';
                try {
                  renderTerms();
                } catch(e) {
                  console.error('renderTerms error:', e);
                }
                return;
              }
            } catch {
              // skip malformed lines
            }
          }
        }
      }
    } catch (err) {
      showError(err.message || 'Failed to load terms');
    }
  }

  // ── Render helpers ────────────────────────────────────────────────────────
  function showLoading(msg) {
    const body = document.getElementById('it-body');
    if (body) body.innerHTML = `<div id="it-loading"><div class="it-spinner"></div><p style="color:#fff;font-weight:600">${msg}</p></div>`;
    document.getElementById('it-footer').style.display = 'none';
  }

  function showError(msg) {
    const body = document.getElementById('it-body');
    if (body) body.innerHTML = `<div id="it-loading"><p style="color:#ef4444">${msg}</p></div>`;
  }

  function renderTerms() {
    if (!termsData) return;
    const section = termsData.sections.find(s => s.id === activeSection);
    document.getElementById('it-title').textContent = `Terms of Service · ${termsData.company}`;
    document.getElementById('it-subtitle').textContent = `${termsData.readTime} min read · AI-analyzed by Claude`;
    document.getElementById('it-footer').style.display = 'flex';
    renderSidebar();
    renderContent(section);
    renderFooter();
  }

  function renderSidebar() {
    const body = document.getElementById('it-body');
    let sidebar = document.getElementById('it-sidebar');
    if (!sidebar) {
      body.innerHTML = '';
      sidebar = document.createElement('div');
      sidebar.id = 'it-sidebar';
      body.appendChild(sidebar);
    }
    sidebar.innerHTML = termsData.sections.map(s => `
      <button class="it-nav-btn ${s.id === activeSection ? 'active' : ''}" onclick="window._IT.selectSection('${s.id}')">
        ${s.title}
        <span class="it-dot ${reviewedSections.has(s.id) ? 'done' : ''}"></span>
      </button>
    `).join('');
  }

  function renderContent(section) {
    if (!section) return;
    const body = document.getElementById('it-body');
    const sidebar = document.getElementById('it-sidebar');

    let contentEl = document.getElementById('it-content');
    if (!contentEl) {
      contentEl = document.createElement('div');
      contentEl.id = 'it-content';
      body.appendChild(contentEl);
    }

    contentEl.innerHTML = `
      <h3 style="font-size:22px;font-weight:700;margin:0 0 4px">${section.title}</h3>
      <p style="color:#71717a;font-size:13px;margin:0 0 20px">${section.clauses.length} key points · Click each to learn more</p>
      ${section.clauses.map(clause => {
        const r = RISK[clause.riskLevel] || RISK.neutral;
        const isExpanded = expandedClause === clause.id;
        return `
          <div class="it-clause" onclick="window._IT.toggleClause('${clause.id}')">
            <div class="it-clause-header">
              <span class="it-risk-dot" style="background:${r.color}"></span>
              <div style="flex:1">
                <div class="it-clause-title">${clause.title}</div>
                <div class="it-clause-summary">${clause.summary}</div>
              </div>
              <span class="it-badge" style="background:${r.bg};color:${r.color}">${r.label.toUpperCase()}</span>
            </div>
            ${isExpanded ? `
              <div class="it-clause-body">
                <div class="it-plain">${clause.plainEnglish}</div>
                ${clause.riskReason ? `<p style="color:#71717a;font-size:13px;margin:10px 0 0">${clause.riskReason}</p>` : ''}
              </div>
            ` : ''}
          </div>
        `;
      }).join('')}
      ${!reviewedSections.has(activeSection) ? `<button id="it-mark-btn" onclick="window._IT.markReviewed()">Mark as Reviewed ›</button>` : ''}
    `;
  }

  function renderFooter() {
    const dots = document.getElementById('it-progress-dots');
    const count = document.getElementById('it-reviewed-count');
    const btn = document.getElementById('it-agree-btn');
    if (!termsData) return;

    if (dots) dots.innerHTML = termsData.sections.map(s =>
      `<div class="it-prog-dot ${reviewedSections.has(s.id) ? 'done' : ''}"></div>`
    ).join('');

    if (count) count.textContent = `${reviewedSections.size} of ${termsData.sections.length} reviewed`;

    const allDone = reviewedSections.size >= termsData.sections.length;
    if (btn) {
      btn.className = allDone ? 'ready' : '';
      btn.disabled = !allDone;
    }
  }

  // ── Public API ────────────────────────────────────────────────────────────
  window._IT = {
    selectSection(id) {
      activeSection = id;
      expandedClause = '';
      renderSidebar();
      renderContent(termsData?.sections.find(s => s.id === id));
    },
    toggleClause(id) {
      expandedClause = expandedClause === id ? '' : id;
      renderContent(termsData?.sections.find(s => s.id === activeSection));
    },
    markReviewed() {
      reviewedSections.add(activeSection);
      const idx = termsData.sections.findIndex(s => s.id === activeSection);
      if (idx < termsData.sections.length - 1) {
        activeSection = termsData.sections[idx + 1].id;
        expandedClause = '';
      }
      renderSidebar();
      renderContent(termsData?.sections.find(s => s.id === activeSection));
      renderFooter();
    },
    agree() {
      if (reviewedSections.size < (termsData?.sections.length || 0)) return;
      window.dispatchEvent(new CustomEvent('innovateterms:agreed'));
      close();
    },
    close() { close(); },
  };

  function close() {
    const overlay = document.getElementById('it-overlay');
    if (overlay) overlay.remove();
  }

  // ── Open ──────────────────────────────────────────────────────────────────
  function open() {
    if (document.getElementById('it-overlay')) return;

    const overlay = document.createElement('div');
    overlay.id = 'it-overlay';
    overlay.onclick = (e) => { if (e.target === overlay) close(); };

    overlay.innerHTML = `
      <div id="it-modal">
        <div id="it-header">
          <div>
            <h2 id="it-title">Terms of Service</h2>
            <p id="it-subtitle">Loading...</p>
          </div>
          <button id="it-close" onclick="window._IT.close()">✕</button>
        </div>
        <div id="it-body">
          <div id="it-sidebar"></div>
        </div>
        <div id="it-footer" style="display:none">
          <div id="it-progress">
            <div id="it-progress-dots"></div>
            <span id="it-reviewed-count">0 of 0 reviewed</span>
          </div>
          <button id="it-agree-btn" onclick="window._IT.agree()">I Agree to Terms</button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    fetchAndAnalyze();
  }

  // ── Inject styles ─────────────────────────────────────────────────────────
  const style = document.createElement('style');
  style.textContent = STYLES;
  document.head.appendChild(style);

  // ── Public interface ──────────────────────────────────────────────────────
  window.InnovateTerms = { open, close };

  // ── Auto-inject trigger button ────────────────────────────────────────────
  if (CONFIG.autoInject) {
    document.addEventListener('DOMContentLoaded', () => {
      const btn = document.createElement('button');
      btn.id = 'it-trigger';
      btn.textContent = CONFIG.buttonText;
      btn.onclick = open;
      document.body.appendChild(btn);
    });
  }

  // ── Auto-trigger: attach to existing terms/privacy/conditions links ────────
  if (CONFIG.trigger === 'auto') {
    const TERMS_PATTERN = /terms|privacy|conditions/i;

    function attachAutoTriggers() {
      document.querySelectorAll('a, button').forEach(el => {
        if (TERMS_PATTERN.test(el.textContent.trim()) && !el.dataset.itBound) {
          el.dataset.itBound = '1';
          el.addEventListener('click', e => {
            e.preventDefault();
            open();
          });
        }
      });
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', attachAutoTriggers);
    } else {
      attachAutoTriggers();
    }
  }

})();
