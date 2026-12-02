/* ============================================================
KERALA LOCAL FINDER — UI COMPONENTS
Pure render functions. Each returns HTML strings.
============================================================ */

/* ---------- ICONS ---------- */
const ICONS = {
restaurant: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 3v7a2 2 0 0 0 2 2h0V3M7 3v9M7 12v9M17 3c-1.5 0-3 1.5-3 4s1.5 4 3 4v10" />
</svg>`,
hotel: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round">
    <path d="M3 21V7l9-4 9 4v14" />
    <path d="M9 21v-6h6v6" />
    <path d="M7 10h.01M17 10h.01M7 14h.01M17 14h.01" />
</svg>`,
hospital: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M12 8v8M8 12h8" />
</svg>`,
clinic: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
    <path d="M12 8v8M8 12h8" />
</svg>`,
school: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round">
    <path d="M22 10 12 4 2 10l10 6 10-6Z" />
    <path d="M6 12v5a6 3 0 0 0 12 0v-5" />
</svg>`,
code: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round">
    <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16" />
</svg>`,
plane: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round">
    <path
        d="M17.8 19.2 16 11l3.5-3.5a2.1 2.1 0 0 0-3-3L13 8 4.8 6.2c-.5-.1-.9.2-1 .6l-.1.4c-.1.4.1.8.5 1L9 11l-2 2-3-.5c-.3 0-.6.1-.7.4l-.2.6c-.1.3 0 .6.3.8L7 17l2.7 4.6c.2.3.5.4.8.3l.6-.2c.3-.1.4-.4.4-.7L11 18l2-2 2.8 4.8c.2.4.6.6 1 .5l.4-.1c.4-.1.7-.5.6-1Z" />
</svg>`,
scissors: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round">
    <circle cx="6" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12" />
</svg>`,
car: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round">
    <path d="M5 17h14M6 17v-3l2-5h8l2 5v3" />
    <circle cx="8" cy="17" r="2" />
    <circle cx="16" cy="17" r="2" />
</svg>`,
home: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round">
    <path d="M3 11l9-8 9 8" />
    <path d="M5 10v10h14V10" />
</svg>`,
hammer: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round">
    <path d="m15 12-8.5 8.5a2.1 2.1 0 0 1-3-3L12 9" />
    <path d="M17.6 6.4 15 9l-3-3 2.6-2.6a2 2 0 0 1 2.8 0l.2.2a2 2 0 0 1 0 2.8Z" />
</svg>`,
bolt: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round">
    <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z" />
</svg>`,
camera: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round">
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2Z" />
    <circle cx="12" cy="13" r="4" />
</svg>`,
heart: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round">
    <path
        d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
</svg>`,
cart: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round">
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
</svg>`,
tools: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round">
    <path
        d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9L5.6 21.4a2 2 0 0 1-2.8-2.8l7.9-7.9a6 6 0 0 1 7.9-7.9Z" />
</svg>`,
megaphone: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round">
    <path d="m3 11 18-5v12L3 13v-2Z" />
    <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
</svg>`,
briefcase: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
</svg>`,
bag: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
    <path d="M3 6h18M16 10a4 4 0 0 1-8 0" />
</svg>`,
wallet: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round">
    <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
    <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
    <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
</svg>`,
shield: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 2 4 6v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6Z" />
</svg>`,
truck: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round">
    <path d="M1 3h15v13H1zM16 8h4l3 3v5h-7V8Z" />
    <circle cx="5.5" cy="18.5" r="2.5" />
    <circle cx="18.5" cy="18.5" r="2.5" />
</svg>`,
check: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"
    stroke-linecap="round" stroke-linejoin="round">
    <path d="m9 11 3 3L22 4" />
    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
</svg>`,
sparkle: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round">
    <path d="m12 3 1.9 5.8L20 10l-5.1 3.2L12 19l-2.9-5.8L4 10l6.1-1.2Z" />
</svg>`,
search: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
</svg>`,
pin: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"
    stroke-linecap="round" stroke-linejoin="round">
    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
</svg>`,
verified: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"
    stroke-linecap="round" stroke-linejoin="round">
    <path d="M12 2 4 6v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6Z" />
    <path d="m9 12 2 2 4-4" />
</svg>`,
phone: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"
    stroke-linecap="round" stroke-linejoin="round">
    <path
        d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2Z" />
</svg>`,
arrow: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"
    stroke-linecap="round" stroke-linejoin="round">
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
</svg>`
};

/* ---------- HELPERS ---------- */
function getIcon(name) { return ICONS[name] || ICONS.search; }

/* Business open status based on defined sample hours */
function getOpenStatus(hours) {
if (!hours) return { open: false, label: 'Hours unavailable' };
if (hours.open === 0 && hours.close === 24) return { open: true, label: 'Open 24 hours' };
const now = new Date();
const h = now.getHours();
const isOpen = h >= hours.open && h < hours.close; return { open: isOpen, label: isOpen ? 'Open now' : 'Closed now' }; }
    /* Format hour to 12h for tooltip/aria */ function formatHour(h) { const ampm=h>= 12 ? 'PM' : 'AM';
    const hh = h % 12 === 0 ? 12 : h % 12;
    return `${hh} ${ampm}`;
    }

    /* ---------- CATEGORY CARD ---------- */
    function categoryCard(cat) {
    return `
    <a href="category.html?c=${cat.slug}" class="category-card" aria-label="Browse ${cat.name} businesses in Kerala">
        <span class="category-icon">${getIcon(cat.icon)}</span>
        <span class="category-name">${cat.name}</span>
        <span class="category-desc">${cat.desc}</span>
        <span class="category-arrow">${getIcon('arrow')}</span>
    </a>`;
    }

    /* ---------- LOCATION CARD ---------- */
    function locationCard(d) {
    return `
    <a href="search.html?district=${d.slug}" class="location-card" aria-label="Businesses in ${d.name}">
        <span class="location-icon">${getIcon('pin')}</span>
        <span class="location-name">${d.name}</span>
        <span class="location-blurb">${d.blurb}</span>
    </a>`;
    }

    /* ---------- BUSINESS CARD ---------- */
    function businessCard(b, compact = false) {
    const status = getOpenStatus(b.hours);
    const statusClass = status.open ? 'is-open' : 'is-closed';
    const verifiedHtml = b.verified
    ? `<span class="verified-badge" title="Verified business">${getIcon('verified')} Verified</span>`
    : '';

    const mediaHtml = b.image
    ? `<img src="${b.image}" alt="${b.name} — ${b.category} in ${b.district}" loading="lazy" />`
    : `<div class="biz-initials" style="background:${b.color}">${b.initials}</div>`;

    return `
    return `
    <article class="business-card${compact ? ' is-compact' : ''}">
        <div class="biz-media">${mediaHtml}</div>
        <div class="biz-body">
            <div class="biz-meta">
                <span class="biz-cat">${b.category}</span>
                ${verifiedHtml}
            </div>
            <h3 class="biz-name">${b.name}</h3>
            <p class="biz-loc">${getIcon('pin')} ${b.district}</p>
            ${compact ? '' : `<p class="biz-desc">${b.desc}</p>`}
            <div class="biz-footer">
                <span class="status-pill ${statusClass}">${status.label}</span>
                <a href="business-profile.html?id=${b.id}" class="btn btn-sm btn-ghost">View</a>
            </div>
        </div>
    </article>`;
}

function serviceCard(s) {
    return `
    <a href="search.html?q=${encodeURIComponent(s.title)}" class="service-card">
        <span class="service-icon">${getIcon(s.icon)}</span>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
    </a>`;
}

function cityCard(c) {
    const distSlug = c.district.toLowerCase();
    return `
    <a href="search.html?district=${distSlug}" class="city-card">
        <div class="city-top">
            <h3>${c.name}</h3>
            <span class="city-count">${c.count.toLocaleString()}+</span>
        </div>
        <p class="city-district">${c.district} District</p>
        <p class="city-blurb">${c.blurb}</p>
    </a>`;
}

function articleCard(a) {
    return `
    <a href="blog.html" class="article-card">
        <div class="article-meta">
            <span class="article-cat">${a.category}</span>
            <span class="article-read">${a.read}</span>
        </div>
        <h3>${a.title}</h3>
        <p>${a.excerpt}</p>
    </a>`;
}

function toolCard(t) {
    return `
    <a href="seo-lab.html" class="tool-card">
        <span class="tool-icon">${getIcon(t.icon)}</span>
        <h3>${t.title}</h3>
        <p>${t.desc}</p>
    </a>`;
}
