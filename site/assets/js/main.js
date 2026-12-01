/* ============================================================
KERALA LOCAL FINDER — MAIN ENTRY
============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    const render = (id, items, fn) => {
        const el = document.getElementById(id);
        if (el && Array.isArray(items)) {
            el.innerHTML = items.map(fn).join('');
        }
    };

    render('categoryGrid', KLF.categories.slice(0, 8), categoryCard);
    render('locationGrid', KLF.districts, locationCard);
    render('featuredGrid', KLF.businesses, b => businessCard(b, false));
    render('recentGrid', KLF.recentBusinesses, b => businessCard(b, true));
    render('servicesGrid', KLF.services, serviceCard);
    render('citiesGrid', KLF.cities, cityCard);
    render('articlesGrid', KLF.articles, articleCard);
    render('toolsGrid', KLF.tools, toolCard);

    // Populate search selects if present
    const catSelect = document.querySelector('select[name="category"], #searchCategory');
    if (catSelect && catSelect.options.length <= 1) {
        KLF.categories.forEach(c => {
            const opt = document.createElement('option');
            opt.value = c.slug;
            opt.textContent = c.name;
            catSelect.appendChild(opt);
        });
    }

    const distSelect = document.querySelector('select[name="district"], #searchDistrict');
    if (distSelect && distSelect.options.length <= 1) {
        KLF.districts.forEach(d => {
            const opt = document.createElement('option');
            opt.value = d.slug;
            opt.textContent = d.name;
            distSelect.appendChild(opt);
        });
    }

    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('is-open');
        });
    }
});
