const WeatherView = {
    title: 'Weather Advisory',

    template() {
        return `
            <header class="page-banner">
                <div class="container">
                    <h1>Precision Weather Advisory</h1>
                    <p>Three-day district forecasts with harvest and transport guidance, powered by a live weather service.</p>
                </div>
            </header>

            <section class="container weather-section">
                <div class="filter-bar">
                    <select id="weatherDistrict" aria-label="Select district"></select>
                    <button type="button" class="ghost-btn" id="weatherRefresh">Refresh</button>
                </div>
                <div id="weatherResult"><p class="empty-state">Select a district to view its forecast.</p></div>
            </section>`;
    },

    init(el) {
        const select = el.querySelector('#weatherDistrict');
        const refresh = el.querySelector('#weatherRefresh');
        const result = el.querySelector('#weatherResult');

        select.innerHTML = UI.options(DISTRICTS, 'Select district');

        function render(data) {
            const stats = [
                { value: data.temperatureC.toFixed(1) + ' C', label: 'Temperature' },
                { value: data.humidityPercent + '%', label: 'Humidity' },
                { value: data.windKmh.toFixed(1) + ' km/h', label: 'Wind speed' },
                { value: data.precipitationMm.toFixed(1) + ' mm', label: 'Rain now' }
            ];

            result.innerHTML = `
                <h2 class="weather-title">${UI.escape(data.district)}</h2>
                <div class="stat-grid">
                    ${stats.map(stat => `<div class="stat-card"><strong>${stat.value}</strong><span>${stat.label}</span></div>`).join('')}
                </div>
                <p class="notice advisory">${UI.escape(data.advisory)}</p>
                <div class="forecast-grid">
                    ${data.forecast.map(day => `
                        <div class="forecast-card">
                            <h3>${UI.escape(day.date)}</h3>
                            <p>High <strong>${day.maxC.toFixed(1)} C</strong></p>
                            <p>Low <strong>${day.minC.toFixed(1)} C</strong></p>
                            <p>Rain <strong>${day.rainMm.toFixed(1)} mm</strong></p>
                        </div>`).join('')}
                </div>`;
        }

        async function load() {
            if (!select.value) {
                return;
            }

            result.innerHTML = '<p class="empty-state">Loading forecast...</p>';

            try {
                render(await Api.get('/weather?district=' + encodeURIComponent(select.value)));
            } catch (error) {
                result.innerHTML = `<p class="empty-state error">${UI.escape(error.message)}</p>`;
                if (error.status === 429) {
                    UI.toast(error.message, 'error');
                }
            }
        }

        select.addEventListener('change', load);
        refresh.addEventListener('click', load);
    }
};

Router.register('/weather', WeatherView);
