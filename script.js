const PROJECTS = {
    sso: {
        tag: 'Identity & Security',
        title: 'TripWise Central SSO',
        summary: 'Built a centralized Single Sign-On Identity Provider uniting 10 independent TNVS department portals under one secure login, with strict hardware trust and unified cross-team notifications.',
        highlights: [
            '4-tier Role-Based Access Control (Super Admin, Admin, Staff, Other Employee) with per-app landing routes.',
            'Mandatory RFC 6238 TOTP 2FA with atomic clock sync and hardware workstation binding approvals.',
            'Cross-subdomain Single Logout (SLO) via HMAC-signed presence cookies and one-time SHA-256 handoff tickets.',
            'Unified Notification Hub with in-app bell drawer, email preferences, and deep-link SSO routing.'
        ],
        tech: ['Laravel', 'PHP 8', 'PostgreSQL', 'Supabase', 'TOTP 2FA', 'HMAC-SHA256', 'PHPUnit'],
        link: 'https://tripwisetnvs.tech'
    },
    gateway: {
        tag: 'Microservices & Proxy',
        title: 'TripWise Universal API Gateway',
        summary: 'Designed and deployed a centralized reverse proxy and telemetry command center enabling 10 separate student teams to exchange data safely without exposing raw internal credentials.',
        highlights: [
            'Dynamic cross-team reverse proxy (/api/v1/proxy/{team}/{module}) with automatic upstream key injection.',
            'Per-team Circuit Breakers (Normal, Read-Only, Quarantined) and 24-hour zero-downtime API key rotation.',
            'Automated Schema Drift detection, sensitive payload redaction, and live connection flow monitoring.',
            'Universal Cross-Team Notification Dispatch API relaying actionable events directly to Central SSO.'
        ],
        tech: ['Laravel', 'PHP 8', 'REST API Proxy', 'Circuit Breakers', 'Telemetry', 'Nginx', 'PHPUnit'],
        link: 'https://github.com/Chris-calm/TNVS-Universal-API-Gateway'
    },
    admin: {
        tag: 'Enterprise ERP',
        title: 'Facilities & Administrative System (Team 8)',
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

// Dynamic year
document.getElementById('year').textContent = String(new Date().getFullYear());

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

// Project architecture modal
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
