/* ============================================================
KERALA LOCAL FINDER — SHARED HEADER & FOOTER
Injects unified navigation across all pages.
============================================================ */
(function () {
    const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

    const navItems = [
        { href: 'index.html', label: 'Home' },
        { href: 'category.html', label: 'Categories' },
        { href: 'search.html', label: 'Explore' },
        { href: 'featured.html', label: 'Featured' },
        { href: 'seo-lab.html', label: 'SEO Lab' }
    ];

    const navLinksHtml = navItems.map(item => {
        const active = page === item.href ? ' active' : '';
        return `<a href="${item.href}" class="nav-link${active}">${item.label}</a>`;
    }).join('');

    const headerHtml = `
    <header class="site-header" id="siteHeader">
        <div class="container header-inner">
            <a href="index.html" class="brand" aria-label="Kerala Local Finder home">
                <span class="brand-mark">K</span>
                <span class="brand-text">
                    <span class="brand-name">Kerala Local</span>
                    <span class="brand-sub">Finder</span>
                </span>
            </a>

            <nav class="main-nav" id="mainNav" aria-label="Primary">
                ${navLinksHtml}
            </nav>

            <div class="header-actions">
                <a href="search.html" class="icon-btn" aria-label="Search businesses">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                        <circle cx="11" cy="11" r="7" />
                        <path d="m20 20-3.5-3.5" />
                    </svg>
                </a>
                <a href="index.html#list-business" class="btn btn-ghost hide-sm">List Your Business</a>
                <a href="business-profile.html" class="btn btn-primary">Sample Profile</a>
                <button class="menu-toggle" id="menuToggle" aria-label="Toggle menu" aria-expanded="false">
                    <span></span><span></span><span></span>
                </button>
            </div>
        </div>
    </header>`;

    const footerHtml = `
    <footer class="site-footer">
        <div class="container footer-grid">
            <div class="footer-brand">
                <a href="index.html" class="brand brand-dark">
                    <span class="brand-mark">K</span>
                    <span class="brand-text">
                        <span class="brand-name">Kerala Local</span>
                        <span class="brand-sub">Finder</span>
                    </span>
                </a>
                <p>Kerala's modern local business directory. Discover trusted businesses across all 14 districts.</p>
            </div>

            <div class="footer-col">
                <h4>Explore</h4>
                <a href="category.html">All categories</a>
                <a href="search.html">All businesses</a>
                <a href="featured.html">Featured listings</a>
                <a href="business-profile.html">Business profile</a>
            </div>

            <div class="footer-col">
                <h4>For business</h4>
                <a href="index.html#list-business">List your business</a>
                <a href="seo-lab.html">SEO Tools Lab</a>
                <a href="index.html#how-it-works">How it works</a>
                <a href="index.html#why-list">Verification badge</a>
            </div>

            <div class="footer-col">
                <h4>Quick Links</h4>
                <a href="search.html?district=ernakulam">Ernakulam / Kochi</a>
                <a href="search.html?district=thiruvananthapuram">Thiruvananthapuram</a>
                <a href="search.html?district=kozhikode">Kozhikode</a>
                <a href="search.html?district=thrissur">Thrissur</a>
            </div>
        </div>

        <div class="container footer-bottom">
            <p>© 2026 Kerala Local Finder. Made with care in Kerala.</p>
            <p class="footer-lang">English · മലയാളം · हिन्दी</p>
        </div>
    </footer>`;

    document.addEventListener('DOMContentLoaded', () => {
        const headerMount = document.getElementById('klf-header');
        if (headerMount) headerMount.outerHTML = headerHtml;

        const footerMount = document.getElementById('klf-footer');
        if (footerMount) footerMount.outerHTML = footerHtml;

        const menuToggle = document.getElementById('menuToggle');
        const mainNav = document.getElementById('mainNav');
        if (menuToggle && mainNav) {
            menuToggle.addEventListener('click', () => {
                const open = mainNav.classList.toggle('is-open');
                menuToggle.setAttribute('aria-expanded', String(open));
            });
        }
    });
})();
