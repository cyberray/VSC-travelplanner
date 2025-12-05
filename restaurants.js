document.addEventListener('DOMContentLoaded', () => {
    const countrySelect = document.getElementById('restaurantCountrySelect');
    const filterVegan = document.getElementById('filterVegan');
    const filterHalal = document.getElementById('filterHalal');
    const filterGF = document.getElementById('filterGF');
    const clearBtn = document.getElementById('clearRestaurantFilters');
    const listContainer = document.getElementById('restaurantsList');

    let restaurants = [];

    async function loadRestaurants() {
        try {
            const res = await fetch('data/restaurants_asia.json', {cache: 'no-store'});
            if (!res.ok) throw new Error('Failed to load restaurants');
            restaurants = await res.json();
            populateCountrySelect();
            renderRestaurants(restaurants);
        } catch (err) {
            listContainer.innerHTML = '<div class="notice">Unable to load restaurant data.</div>';
            console.error('restaurants load error', err);
        }
    }

    function populateCountrySelect() {
        const countries = Array.from(new Set(restaurants.map(r => r.country))).sort();
        countries.forEach(country => {
            const opt = document.createElement('option');
            opt.value = country;
            opt.textContent = country;
            countrySelect.appendChild(opt);
        });
    }

    function renderRestaurants(items) {
        if (!items || items.length === 0) {
            listContainer.innerHTML = '<div class="notice">No restaurants match your filters.</div>';
            return;
        }

        listContainer.innerHTML = items.map(r => {
            const tags = [];
            if (r.vegan) tags.push('Vegan');
            if (r.halal) tags.push('Halal');
            if (r.gluten_free) tags.push('Gluten-free');

            return `
                <div class="service-card restaurant-card">
                    <div class="service-card-header">
                        <h3>${escapeHtml(r.name)}</h3>
                        <div class="service-meta">${escapeHtml(r.city)}, ${escapeHtml(r.country)}</div>
                    </div>
                    <p class="service-desc">${escapeHtml(r.description || '')}</p>
                    <div class="service-tags">${tags.map(t => `<span class="tag">${t}</span>`).join(' ')}</div>
                    <div class="service-actions">
                        ${r.website ? `<a href="${escapeAttr(r.website)}" target="_blank" rel="noopener">Website</a>` : ''}
                        ${r.address ? `<span class="address">${escapeHtml(r.address)}</span>` : ''}
                    </div>
                </div>
            `;
        }).join('');
    }

    function applyFilters() {
        const country = countrySelect.value;
        const vegan = filterVegan.checked;
        const halal = filterHalal.checked;
        const gf = filterGF.checked;

        let filtered = restaurants.slice();
        if (country) filtered = filtered.filter(r => r.country === country);
        if (vegan) filtered = filtered.filter(r => r.vegan === true);
        if (halal) filtered = filtered.filter(r => r.halal === true);
        if (gf) filtered = filtered.filter(r => r.gluten_free === true);

        renderRestaurants(filtered);
    }

    clearBtn.addEventListener('click', () => {
        countrySelect.value = '';
        filterVegan.checked = false;
        filterHalal.checked = false;
        filterGF.checked = false;
        renderRestaurants(restaurants);
    });

    [countrySelect, filterVegan, filterHalal, filterGF].forEach(el => {
        el.addEventListener('change', applyFilters);
    });

    // Simple escape helpers
    function escapeHtml(str) {
        if (!str) return '';
        return String(str).replace(/[&<>\"]/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[s]));
    }
    function escapeAttr(str) {
        if (!str) return '';
        return String(str).replace(/"/g, '%22');
    }

    loadRestaurants();
});
