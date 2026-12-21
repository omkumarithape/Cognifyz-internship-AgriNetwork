const CROP_OPTIONS = [...new Set(MARKETS.flatMap(market => market.crops.map(crop => crop.name.split(' (')[0])))].sort();

const DISTRICTS = [...new Set(MARKETS.map(market => market.district))].sort();

const FEATURES = [
    {
        title: 'Real-Time Price Discovery',
        text: 'Empower your harvest decisions with live mandi rate boards, historical trend analysis, and predictive demand forecasts across Maharashtra markets.'
    },
    {
        title: 'Direct-to-Buyer Linkage',
        text: 'Bypass conventional supply chain bottlenecks by negotiating directly with verified food processors, exporters, and wholesale aggregators.'
    },
    {
        title: 'Quality-Based Assaying',
        text: 'List your produce with standardized moisture and grade parameters to command premium market value for superior crop quality.'
    },
    {
        title: 'Transparent Bidding',
        text: 'Farmers can view transparent pricing trends and choose the best competitive offers proposed by multiple verified commercial buyers.'
    },
    {
        title: 'Direct Logistics Support',
        text: 'Integrated supply chain assistance ensures smooth, tracked pickup from farm gates directly to corporate warehouses and collection centers.'
    },
    {
        title: 'Zero Commission Losses',
        text: 'Say goodbye to hidden deductions and middlemen cuts. Get 100% transparent transactions credited securely into bank accounts.'
    }
];

const TOOLS = [
    {
        title: 'Precision Weather Advisory',
        text: 'Get hyper-local meteorological forecasts and automated early alerts for heavy rainfall, drought stress, and pest outbreaks.'
    },
    {
        title: 'Instant Digital Settlements',
        text: 'Experience lightning-fast payment disbursement via UPI and Direct Benefit Transfer (DBT) integration immediately upon delivery confirmation.'
    },
    {
        title: 'Government Scheme Access',
        text: 'Stay updated on state and central agricultural subsidies, PM-KISAN updates, and institutional crop insurance schemes in one place.'
    }
];

const STEPS = [
    {
        title: '1. Register',
        text: 'Create a farmer or buyer account in under a minute with your mobile number and district.'
    },
    {
        title: '2. Discover Prices',
        text: 'Compare APMC mandi rates across markets and find where your crop earns the highest price.'
    },
    {
        title: '3. Connect and Sell',
        text: 'Publish your produce and let verified buyers contact you directly at a fair, transparent rate.'
    }
];
