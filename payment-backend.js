const path = require('path');
const fs = require('fs');

// Debug: Check if .env file exists
const envPath = path.join(__dirname, '.env');
console.log('Looking for .env at:', envPath);
console.log('.env exists:', fs.existsSync(envPath));

// Load .env file with explicit path
const result = require('dotenv').config({ 
    path: envPath
});

if (result.error) {
    console.error('❌ Error loading .env:', result.error);
    process.exit(1);
}

// Manually assign parsed variables to process.env
if (result.parsed) {
    Object.keys(result.parsed).forEach(key => {
        process.env[key] = result.parsed[key];
    });
    console.log('✅ .env loaded successfully');
    console.log('Variables loaded:', Object.keys(result.parsed).length);
} else {
    console.error('❌ No variables parsed from .env file');
    process.exit(1);
}

// Debug: Show what was loaded (first 20 chars only for security)
console.log('STRIPE_SECRET_KEY loaded:', process.env.STRIPE_SECRET_KEY ? process.env.STRIPE_SECRET_KEY.substring(0, 20) + '...' : 'NOT FOUND');
console.log('PORT:', process.env.PORT);

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:8080' }));
app.use(bodyParser.json());

// Initialize Stripe AFTER loading .env
let stripe = null;
if (process.env.STRIPE_SECRET_KEY) {
    stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
    console.log('✅ Stripe initialized successfully');
} else {
    console.error('❌ STRIPE_SECRET_KEY not found in environment variables');
    console.error('Make sure .env file has: STRIPE_SECRET_KEY=sk_test_...');
}

// Health check
app.get('/', (req, res) => {
    res.json({ 
        status: 'Payment server running', 
        stripe: !!stripe,
        env: !!process.env.STRIPE_SECRET_KEY
    });
});

// Create Stripe Checkout Session
app.post('/create-checkout-session', async (req, res) => {
    if (!stripe) {
        return res.status(500).json({ error: 'Stripe not configured' });
    }
    
    try {
        const { priceId } = req.body;
        
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [{ price: priceId, quantity: 1 }],
            mode: 'subscription',
            success_url: `${process.env.CLIENT_URL}/payment-success.html?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.CLIENT_URL}`,
        });

        res.json({ id: session.id });
    } catch (error) {
        console.error('Error creating checkout session:', error);
        res.status(500).json({ error: error.message });
    }
});

// Create Payment Intent (one-time)
app.post('/create-payment-intent', async (req, res) => {
    try {
        const { amount, currency = 'usd', description } = req.body;

        const paymentIntent = await stripe.paymentIntents.create({
            amount: Math.round(amount * 100),
            currency,
            description,
            automatic_payment_methods: { enabled: true },
        });

        res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error) {
        console.error('Error creating payment intent:', error);
        res.status(500).json({ error: error.message });
    }
});

// --- Aliases for frontend compatibility (/api/*)
// Some frontends call `/api/create-checkout-session` and `/api/create-payment-intent`.
// Provide duplicate endpoints so the UI works without changing frontend code.
app.post('/api/create-checkout-session', async (req, res) => {
    if (!stripe) {
        return res.status(500).json({ error: 'Stripe not configured' });
    }

    try {
        const { priceId } = req.body;

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [{ price: priceId, quantity: 1 }],
            mode: 'subscription',
            success_url: `${process.env.CLIENT_URL}/payment-success.html?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.CLIENT_URL}`,
        });

        res.json({ id: session.id });
    } catch (error) {
        console.error('Error creating checkout session (api alias):', error);
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/create-payment-intent', async (req, res) => {
    if (!stripe) {
        return res.status(500).json({ error: 'Stripe not configured' });
    }

    try {
        const { amount, currency = 'usd', description } = req.body;

        const paymentIntent = await stripe.paymentIntents.create({
            amount: Math.round(amount * 100),
            currency,
            description,
            automatic_payment_methods: { enabled: true },
        });

        res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error) {
        console.error('Error creating payment intent (api alias):', error);
        res.status(500).json({ error: error.message });
    }
});

// Webhook handler
app.post('/webhook', bodyParser.raw({ type: 'application/json' }), async (req, res) => {
    const sig = req.headers['stripe-signature'];
    let event;

    try {
        event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
    } catch (err) {
        console.error('Webhook signature verification failed:', err.message);
        return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // Handle events
    switch (event.type) {
        case 'checkout.session.completed':
            console.log('Payment successful!', event.data.object);
            break;
        case 'invoice.payment_succeeded':
            console.log('Subscription payment received!', event.data.object);
            break;
        case 'customer.subscription.deleted':
            console.log('Subscription cancelled', event.data.object);
            break;
        default:
            console.log(`Unhandled event type: ${event.type}`);
    }

    res.json({ received: true });
});

// Start server
app.listen(PORT, () => {
    console.log(`✅ Payment server running on http://localhost:${PORT}`);
    console.log(`✅ Stripe initialized`);
    if (process.env.PAYPAL_CLIENT_ID) {
        console.log(`✅ PayPal initialized (Sandbox mode)`);
    }
});

// Config endpoint for frontend to fetch public keys / client config
app.get('/config', (req, res) => {
    res.json({
        stripePublishableKey: process.env.STRIPE_PUBLISHABLE_KEY || null,
        clientUrl: process.env.CLIENT_URL || ''
    });
});