function featureSection(title, subtitle, items, extraClass = '') {
    const boxes = items.map(item => `
        <div class="feature-box">
            <h3>${item.title}</h3>
            <p>${item.text}</p>
        </div>`).join('');

    return `
        <section class="features-section ${extraClass}">
            <div class="container">
                <h2 class="section-title">${title}</h2>
                <p class="section-subtitle">${subtitle}</p>
                <div class="feature-grid">${boxes}</div>
            </div>
        </section>`;
}

const HomeView = {
    title: 'Home',

    template() {
        return `
            <header class="hero-section">
                <div class="container hero-content">
                    <h1>Connecting Farmers, Knowledge, and the Future of Agriculture</h1>
                    <p>A transparent digital platform linking Kisan directly with verified wholesale buyers, eliminating middlemen, and ensuring fair pricing for every harvest.</p>
                    <div class="hero-buttons">
                        <a href="#/markets" class="cta-btn">Explore Live Mandi Prices</a>
                        <a href="#/register" class="cta-btn secondary-cta">Get Started</a>
                    </div>
                </div>
            </header>

            <section class="stats-section container">
                <div class="stat-grid" id="statGrid"></div>
            </section>

            ${featureSection(
                'How AgriNetwork Transforms Farming',
                'Bridging the gap between agricultural producers and institutional buyers with complete market transparency.',
                FEATURES
            )}`;
    },

    async init(el) {
        const grid = el.querySelector('#statGrid');

        try {
            const markets = await MarketSource.load();
            const entries = markets.flatMap(market => market.crops.map(crop => ({ ...crop, market: market.name })));
            const crops = new Set(entries.map(entry => UI.cropKey(entry.name)));
            const top = entries.reduce((best, entry) => (entry.price > best.price ? entry : best), entries[0]);

            const stats = [
                { value: markets.length, label: 'APMC markets tracked' },
                { value: crops.size, label: 'Crops with live rates' },
                { value: entries.length, label: 'Price points available' },
                { value: 'Rs. ' + top.price.toLocaleString('en-IN'), label: 'Highest rate: ' + UI.cropKey(top.name) }
            ];

            grid.innerHTML = stats.map(stat => `
                <div class="stat-card">
                    <strong>${stat.value}</strong>
                    <span>${stat.label}</span>
                </div>`).join('');
        } catch (error) {
            el.querySelector('.stats-section').hidden = true;
        }
    }
};

const AboutView = {
    title: 'About Us',

    template() {
        return `
            <header class="page-banner">
                <div class="container">
                    <h1>About AgriNetwork</h1>
                    <p>Our mission is to give every farmer a fair price, a direct buyer, and the knowledge to grow with confidence.</p>
                </div>
            </header>
            ${featureSection(
                'How AgriNetwork Transforms Farming',
                'Bridging the gap between agricultural producers and institutional buyers with complete market transparency.',
                FEATURES
            )}
            ${featureSection(
                'Empowering Farmers with Smart Tools & Insights',
                'Advanced digital utilities engineered to maximize farm yield and financial security.',
                TOOLS,
                'secondary-features'
            )}
            ${featureSection(
                'Get Started in Three Steps',
                'From registration to your first fair deal.',
                STEPS
            )}`;
    }
};

const NotFoundView = {
    title: 'Page Not Found',

    template() {
        return `
            <section class="form-section container">
                <div class="form-card narrow">
                    <div class="success-panel">
                        <h2>Page not found</h2>
                        <p>The page you are looking for does not exist.</p>
                        <a href="#/" class="cta-btn">Back to Home</a>
                    </div>
                </div>
            </section>`;
    }
};

Router.register('/', HomeView);
Router.register('/about', AboutView);
Router.register('/404', NotFoundView);
