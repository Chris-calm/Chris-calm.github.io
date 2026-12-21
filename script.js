const PROJECTS = {
    sso: {
        tag: 'Identity & Security / 2026',
        title: 'TripWise Central SSO',
        summary: 'Built a centralized Single Sign-On Identity Provider uniting 10 independent TNVS department portals under one secure login, with strict hardware trust and unified cross-team notifications.',
        highlights: [
            '4-tier Role-Based Access Control (Super Admin, Admin, Staff, Other Employee) with per-app landing routes.',
            'Mandatory RFC 6238 TOTP 2FA with atomic clock sync and hardware workstation binding approvals.',
            'Cross-subdomain Single Logout (SLO) via HMAC-signed presence cookies and one-time SHA-256 handoff tickets.',
            'Unified Notification Hub with live in-app bell drawer, per-user email preferences, and deep-link SSO routing.'
        ],
        tech: ['Laravel', 'PHP 8', 'PostgreSQL', 'Supabase', 'TOTP 2FA', 'HMAC-SHA256', 'PHPUnit'],
        link: 'https://tripwisetnvs.tech'
    },
    gateway: {
        tag: 'Microservices & Proxy / 2026',
        title: 'Universal API Gateway',
        summary: 'Designed and deployed a centralized reverse proxy and telemetry command center enabling 10 separate student teams to exchange data safely without exposing raw internal credentials.',
        highlights: [
            'Dynamic cross-team reverse proxy (/api/v1/proxy/{team}/{module}) with automatic upstream API key injection.',
            'Per-team Circuit Breakers (Normal, Read-Only, Quarantine) and 24-hour zero-downtime API key rotation.',
            'Automated Schema Drift detection, sensitive payload redaction, and live connection flow monitoring.',
            'Universal Cross-Team Notification Dispatch API relaying actionable events directly to Central SSO.'
        ],
        tech: ['Laravel', 'PHP 8', 'REST Proxy', 'Circuit Breakers', 'Telemetry', 'Nginx', 'PHPUnit'],
        link: 'https://github.com/Chris-calm/TNVS-Universal-API-Gateway'
    },
    admin: {
        tag: 'Enterprise ERP / 2026',
        title: 'Facilities & Administrative System',
        summary: 'Full-featured administrative operations portal integrating 5 cross-team Universal APIs for facilities, visitor security, legal cases, commercial contracts, and compliance governance.',
        highlights: [
            'Facilities & Reservations catalog with conflict detection and cross-team booking intake.',
            'Visitor Management with QR badge access control and gate check-in/out logs.',
            'Legal Case Tracking, Commercial Contract Expiry Radar, and Records Retention Compliance.',
            'Automated PHPUnit feature test coverage across SSO callbacks and cross-team API integrations.'
        ],
        tech: ['Laravel', 'PHP 8', 'Tailwind CSS', 'PostgreSQL', 'API Resources', 'PHPUnit'],
        link: 'https://administrative.tripwisetnvs.tech'
    }
};

const GATEWAY_MODES = {
    normal: {
        label: 'Normal',
        nodeSub: 'proxy',
        status: '200 OK · GET / POST / PUT / DELETE · 10/10 teams routable'
    },
    readonly: {
        label: 'Read-Only',
        nodeSub: 'read-only',
        status: '403 WRITE BLOCKED · GET allowed · mutations paused'
    },
    quarantine: {
        label: 'Quarantine',
        nodeSub: '423 halted',
        status: '423 QUARANTINED · downstream fan-out isolated'
    }
};

const MODE_ORDER = ['normal', 'readonly', 'quarantine'];
let currentMode = 'normal';

// Dynamic year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Interactive Gateway Mode Switcher (syncs diagram + top navbar indicator)
const modeButtons = document.querySelectorAll('.mode-btn');
const navGatewayModeText = document.getElementById('navGatewayModeText');
const gatewayNodeSub = document.getElementById('gatewayNodeSub');
const diagramStatusText = document.getElementById('diagramStatusText');

function setGatewayMode(mode) {
    if (!GATEWAY_MODES[mode]) return;
    currentMode = mode;
    document.body.setAttribute('data-gateway-mode', mode);

    const cfg = GATEWAY_MODES[mode];
    if (navGatewayModeText) navGatewayModeText.textContent = cfg.label;
    if (gatewayNodeSub) gatewayNodeSub.textContent = cfg.nodeSub;
    if (diagramStatusText) diagramStatusText.textContent = cfg.status;

    modeButtons.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.mode === mode);
    });
}

modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => setGatewayMode(btn.dataset.mode));
});

document.getElementById('navGatewayStatus')?.addEventListener('click', () => {
    const next = MODE_ORDER[(MODE_ORDER.indexOf(currentMode) + 1) % MODE_ORDER.length];
    setGatewayMode(next);
});

// Interactive hover labels for subsystem nodes 01-10
const diagramHoverHint = document.getElementById('diagramHoverHint');
document.querySelectorAll('.sub-node').forEach((node) => {
    node.addEventListener('mouseenter', () => {
        if (diagramHoverHint) {
            diagramHoverHint.textContent = node.dataset.team || 'subsystem';
            diagramHoverHint.style.color = '#f3f1eb';
        }
    });
    node.addEventListener('mouseleave', () => {
        if (diagramHoverHint) {
            diagramHoverHint.textContent = 'hover node 01–10';
            diagramHoverHint.style.color = '';
        }
    });
});

// Live Scroll Progress Hairline + Active Nav Scrollspy
const scrollProgress = document.getElementById('scrollProgress');
const navSectionLinks = document.querySelectorAll('.nav-links a[data-section]');
const trackedSections = ['projects', 'skills', 'experience', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

function updateScrollUI() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    if (scrollProgress) scrollProgress.style.width = `${pct}%`;

    let activeId = '';
    for (const sec of trackedSections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 160) {
            activeId = sec.id;
        }
    }

    navSectionLinks.forEach((link) => {
        link.classList.toggle('active', link.dataset.section === activeId);
    });
}

window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle?.addEventListener('click', () => {
    navLinks?.classList.toggle('open');
});
navLinks?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Copy email button
const copyBtn = document.getElementById('copyEmailBtn');
copyBtn?.addEventListener('click', () => {
    const email = copyBtn.dataset.email || '';
    navigator.clipboard?.writeText(email).then(() => {
        copyBtn.textContent = 'Email Copied!';
        setTimeout(() => {
            copyBtn.textContent = 'Copy Email';
        }, 1800);
    });
});

// Architecture Modal
const modal = document.getElementById('projectModal');
const modalTag = document.getElementById('modalTag');
const modalTitle = document.getElementById('modalTitle');
const modalSummary = document.getElementById('modalSummary');
const modalHighlights = document.getElementById('modalHighlights');
const modalTech = document.getElementById('modalTech');
const modalLink = document.getElementById('modalLink');

function openModal(key) {
    const data = PROJECTS[key];
    if (!data || !modal) return;

    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalLink.href = data.link;

    modalHighlights.innerHTML = '';
    data.highlights.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        modalHighlights.appendChild(li);
    });

    modalTech.innerHTML = '';
    data.tech.forEach((t) => {
        const span = document.createElement('span');
        span.textContent = t;
        modalTech.appendChild(span);
    });

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
    modal?.classList.remove('open');
    modal?.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.open-case-study').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.project));
});

document.getElementById('modalClose')?.addEventListener('click', closeModal);
document.getElementById('modalCloseBtn')?.addEventListener('click', closeModal);
modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});
