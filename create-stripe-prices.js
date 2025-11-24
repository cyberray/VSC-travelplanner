require('dotenv').config();

if (!process.env.STRIPE_SECRET_KEY) {
    console.error('❌ STRIPE_SECRET_KEY not found in environment. Please set it in your .env file first.');
    process.exit(1);
}

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const plans = [
    {
        key: 'basic',
        productName: 'Windsurf Travel Pro',
        description: 'Travel Pro monthly subscription',
        amountCents: 999,
        interval: 'month',
        lookupKey: 'windsurf_travel_pro_monthly',
    },
    {
        key: 'plus',
        productName: 'Windsurf Travel Elite',
        description: 'Travel Elite monthly subscription',
        amountCents: 1999,
        interval: 'month',
        lookupKey: 'windsurf_travel_elite_monthly',
    },
    {
        key: 'agency',
        productName: 'Windsurf Travel Agency',
        description: 'Travel Agency monthly subscription',
        amountCents: 9999,
        interval: 'month',
        lookupKey: 'windsurf_travel_agency_monthly',
    },
];

async function ensureProduct(plan) {
    try {
        const existing = await stripe.products.search({
            query: `name:'${plan.productName.replace(/'/g, "\\'")}'`,
        });
        if (existing.data && existing.data.length > 0) {
            return existing.data[0];
        }
    } catch (error) {
        if (error.code !== 'resource_missing') {
            console.warn(`⚠️ Unable to search for product ${plan.productName}:`, error.message);
        }
    }

    return stripe.products.create({
        name: plan.productName,
        description: plan.description,
        active: true,
    });
}

async function ensurePrice(plan) {
    try {
        const existing = await stripe.prices.search({
            query: `lookup_keys:'${plan.lookupKey}'`,
        });
        if (existing.data && existing.data.length > 0) {
            return existing.data[0];
        }
    } catch (error) {
        if (error.code !== 'resource_missing') {
            console.warn(`⚠️ Unable to search for price ${plan.lookupKey}:`, error.message);
        }
    }

    const product = await ensureProduct(plan);

    return stripe.prices.create({
        product: product.id,
        unit_amount: plan.amountCents,
        currency: 'usd',
        recurring: { interval: plan.interval },
        lookup_key: plan.lookupKey,
        nickname: plan.productName,
    });
}

(async () => {
    console.log('▶️ Creating or retrieving Stripe prices...');
    for (const plan of plans) {
        try {
            const price = await ensurePrice(plan);
            console.log(`✅ ${plan.productName}: ${price.id}`);
        } catch (error) {
            console.error(`❌ Failed to create price for ${plan.productName}:`, error.message);
        }
    }
})();
