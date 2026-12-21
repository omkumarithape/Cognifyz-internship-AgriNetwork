function marketCardHtml(market, crop, isOpen) {
    const rows = market.crops.map(item => {
        const highlighted = crop && UI.cropKey(item.name) === crop ? 'highlight' : '';
        return `<li class="${highlighted}"><span>${UI.escape(item.name)}</span> <strong>${UI.formatPrice(item.price)}</strong></li>`;
    }).join('');

    return `
        <div class="market-card${isOpen ? ' active' : ''}" data-name="${UI.escape(market.name)}">
            <div class="market-header">
                <h3>${UI.escape(market.name)}</h3>
                <span class="toggle-icon">+</span>
            </div>
            <div class="market-details">
                <ul class="crop-list">${rows}</ul>
            </div>
        </div>`;
}

const MarketsView = {
    title: 'Markets',

    template() {
        return `
            <section class="container price-section">
                <h2 class="section-title">APMC Market Wise Price Discovery</h2>
                <p class="section-subtitle">Search for a specific crop or market below, or click any card to view detailed daily rates.</p>

                <div class="filter-bar">
                    <input type="text" id="marketSearch" placeholder="Search markets or crops (e.g., Pune, Nashik, Latur)...">
                    <select id="cropFilter" aria-label="Filter by crop"><option value="">All crops</option></select>
                    <select id="sortBy" aria-label="Sort markets">
                        <option value="name">Sort: Market name</option>
                        <option value="price-desc">Sort: Highest price</option>
                        <option value="price-asc">Sort: Lowest price</option>
                    </select>
                    <button type="button" class="ghost-btn" id="toggleAll">Expand all</button>
                </div>

                <div class="price-insight" id="priceInsight" hidden></div>
                <div class="market-grid" id="marketGrid"><p class="empty-state">Loading market prices...</p></div>
                <p class="empty-state" id="marketEmpty" hidden>No markets match your search.</p>
            </section>`;
    },

    async init(el) {
        const grid = el.querySelector('#marketGrid');
        const search = el.querySelector('#marketSearch');
        const cropFilter = el.querySelector('#cropFilter');
        const sortBy = el.querySelector('#sortBy');
        const toggleAll = el.querySelector('#toggleAll');
        const insight = el.querySelector('#priceInsight');
        const empty = el.querySelector('#marketEmpty');

        let markets;

        try {
            markets = await MarketSource.load();
        } catch (error) {
            grid.innerHTML = `<p class="empty-state error">${UI.escape(error.message)}</p>`;
            return;
        }

        const crops = [...new Set(markets.flatMap(market => market.crops.map(item => UI.cropKey(item.name))))].sort();
        cropFilter.insertAdjacentHTML('beforeend', crops.map(crop => `<option value="${UI.escape(crop)}">${UI.escape(crop)}</option>`).join(''));

        const openCards = new Set();
        let visibleNames = [];

        function priceOf(market, crop) {
            const items = crop ? market.crops.filter(item => UI.cropKey(item.name) === crop) : market.crops;
            return items.length ? items.reduce((sum, item) => sum + item.price, 0) / items.length : 0;
        }

        function renderInsight(list, crop) {
            if (!crop || !list.length) {
                insight.hidden = true;
                return;
            }

            const rows = list.map(market => ({ name: market.name, price: Math.round(priceOf(market, crop)) }));
            const best = rows.reduce((a, b) => (b.price > a.price ? b : a));
            const lowest = rows.reduce((a, b) => (b.price < a.price ? b : a));
            const average = Math.round(rows.reduce((sum, row) => sum + row.price, 0) / rows.length);
            const spread = Math.round(((best.price - lowest.price) / lowest.price) * 100);

            insight.hidden = false;
            insight.innerHTML = `
                <div><span>Best price for ${UI.escape(crop)}</span><strong>${UI.formatPrice(best.price)}</strong><small>${UI.escape(best.name)}</small></div>
                <div><span>Lowest price</span><strong>${UI.formatPrice(lowest.price)}</strong><small>${UI.escape(lowest.name)}</small></div>
                <div><span>Market average</span><strong>${UI.formatPrice(average)}</strong><small>Across ${rows.length} markets</small></div>
                <div><span>Price spread</span><strong>${spread}%</strong><small>Best versus lowest market</small></div>`;
        }

        function updateToggleLabel() {
            const allOpen = visibleNames.length > 0 && visibleNames.every(name => openCards.has(name));
            toggleAll.textContent = allOpen ? 'Collapse all' : 'Expand all';
        }

        function render() {
            const query = search.value.trim().toLowerCase();
            const crop = cropFilter.value;

            const list = markets.filter(market => {
                const haystack = (market.name + ' ' + market.crops.map(item => item.name).join(' ')).toLowerCase();
                const matchesQuery = !query || haystack.includes(query);
                const matchesCrop = !crop || market.crops.some(item => UI.cropKey(item.name) === crop);
                return matchesQuery && matchesCrop;
            });

            if (sortBy.value === 'name') {
                list.sort((a, b) => a.name.localeCompare(b.name));
            } else {
                const direction = sortBy.value === 'price-desc' ? -1 : 1;
                list.sort((a, b) => direction * (priceOf(a, crop) - priceOf(b, crop)));
            }

            visibleNames = list.map(market => market.name);
            grid.innerHTML = list.map(market => marketCardHtml(market, crop, openCards.has(market.name))).join('');
            empty.hidden = list.length > 0;
            renderInsight(list, crop);
            updateToggleLabel();
        }

        grid.addEventListener('click', event => {
            const card = event.target.closest('.market-card');
            if (!card) {
                return;
            }

            card.classList.toggle('active');
            if (card.classList.contains('active')) {
                openCards.add(card.dataset.name);
            } else {
                openCards.delete(card.dataset.name);
            }
            updateToggleLabel();
        });

        toggleAll.addEventListener('click', () => {
            const allOpen = visibleNames.every(name => openCards.has(name));
            visibleNames.forEach(name => (allOpen ? openCards.delete(name) : openCards.add(name)));
            render();
        });

        search.addEventListener('input', render);
        cropFilter.addEventListener('change', render);
        sortBy.addEventListener('change', render);

        render();
    }
};

Router.register('/markets', MarketsView);
