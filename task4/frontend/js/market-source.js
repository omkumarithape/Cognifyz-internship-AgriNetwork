const MarketSource = {
    async load() {
        const prices = await Api.get('/prices');
        const grouped = new Map();

        prices.forEach(price => {
            if (!grouped.has(price.market)) {
                grouped.set(price.market, { name: price.market, district: price.district, crops: [] });
            }
            grouped.get(price.market).crops.push({ id: price.id, name: price.crop, price: price.pricePerQuintal });
        });

        return [...grouped.values()];
    },

    async cropAverages() {
        const markets = await this.load();
        const totals = {};

        markets.forEach(market => {
            market.crops.forEach(crop => {
                const key = UI.cropKey(crop.name);
                totals[key] = totals[key] || { sum: 0, count: 0 };
                totals[key].sum += crop.price;
                totals[key].count += 1;
            });
        });

        return Object.fromEntries(Object.entries(totals).map(([key, value]) => [key, Math.round(value.sum / value.count)]));
    }
};
