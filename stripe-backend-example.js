// ===== STRIPE BACKEND EXAMPLE (Node.js + Express) =====
// This file shows how to set up a backend to handle Stripe payments
// Install dependencies: npm install express stripe dotenv cors

require('dotenv').config();
const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY); // Use environment variable
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// ===== SUBSCRIPTION CHECKOUT =====
// Create a Stripe Checkout Session for subscriptions
app.post('/api/create-checkout-session', async (req, res) => {
    try {
        const { priceId, planName } = req.body;

        const session = await stripe.checkout.sessions.create({
            line_items: [{
                price: priceId, // Stripe Price ID (e.g., price_1234567890)
                quantity: 1,
            }],
            mode: 'subscription',
            success_url: `${process.env.CLIENT_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.CLIENT_URL}/cancel`,
            customer_email: req.body.email, // Optional: pre-fill email
            metadata: {
                planName: planName
            },
            // Enable trial period (optional)
            subscription_data: {
                trial_period_days: 14, // 14-day free trial
                metadata: {
                    planName: planName
                }
            }
        });

        res.json({ id: session.id });
    } catch (error) {
        console.error('Error creating checkout session:', error);
        res.status(500).json({ error: error.message });
    }
});

// ===== ONE-TIME PAYMENT =====
// Create a Payment Intent for one-time services
app.post('/api/create-payment-intent', async (req, res) => {
    try {
        const { amount, serviceName, serviceKey } = req.body;

        const paymentIntent = await stripe.paymentIntents.create({
            amount: amount, // Amount in cents (e.g., 4999 = $49.99)
            currency: 'usd',
            metadata: {
                serviceName: serviceName,
                serviceKey: serviceKey
            },
            automatic_payment_methods: {
                enabled: true,
            },
        });

        res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error) {
        console.error('Error creating payment intent:', error);
        res.status(500).json({ error: error.message });
    }
});

// ===== WEBHOOK HANDLER =====
// Handle Stripe webhook events (payment success, subscription changes, etc.)
app.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
    const sig = req.headers['stripe-signature'];
    const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

    let event;

    try {
        event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
    } catch (err) {
        console.error('Webhook signature verification failed:', err.message);
        return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // Handle the event
    switch (event.type) {
        case 'checkout.session.completed':
            const session = event.data.object;
            console.log('Payment successful:', session);
            // TODO: Grant access to premium features
            // Example: updateUserSubscription(session.customer, session.subscription);
            break;

        case 'invoice.payment_succeeded':
            const invoice = event.data.object;
            console.log('Invoice payment succeeded:', invoice);
            // TODO: Continue subscription access
            break;

        case 'invoice.payment_failed':
            const failedInvoice = event.data.object;
            console.log('Invoice payment failed:', failedInvoice);
            // TODO: Send payment failure email
            break;

        case 'customer.subscription.deleted':
            const deletedSubscription = event.data.object;
            console.log('Subscription cancelled:', deletedSubscription);
            // TODO: Revoke premium access
            break;

        case 'customer.subscription.updated':
            const updatedSubscription = event.data.object;
            console.log('Subscription updated:', updatedSubscription);
            // TODO: Update user's plan
            break;

        default:
            console.log(`Unhandled event type: ${event.type}`);
    }

    res.json({ received: true });
});

// ===== CUSTOMER PORTAL =====
// Create a Stripe Customer Portal session (for managing subscriptions)
app.post('/api/create-portal-session', async (req, res) => {
    try {
        const { customerId } = req.body;

        const portalSession = await stripe.billingPortal.sessions.create({
            customer: customerId,
            return_url: `${process.env.CLIENT_URL}/account`,
        });

        res.json({ url: portalSession.url });
    } catch (error) {
        console.error('Error creating portal session:', error);
        res.status(500).json({ error: error.message });
    }
});

// ===== GET SUBSCRIPTION STATUS =====
// Check if user has active subscription
app.post('/api/subscription-status', async (req, res) => {
    try {
        const { customerId } = req.body;

        const subscriptions = await stripe.subscriptions.list({
            customer: customerId,
            status: 'active',
            limit: 1
        });

        if (subscriptions.data.length > 0) {
            const subscription = subscriptions.data[0];
            res.json({
                active: true,
                plan: subscription.items.data[0].price.id,
                currentPeriodEnd: subscription.current_period_end
            });
        } else {
            res.json({ active: false });
        }
    } catch (error) {
        console.error('Error checking subscription:', error);
        res.status(500).json({ error: error.message });
    }
});

// ===== CANCEL SUBSCRIPTION =====
// Allow users to cancel their subscription
app.post('/api/cancel-subscription', async (req, res) => {
    try {
        const { subscriptionId } = req.body;

        const subscription = await stripe.subscriptions.update(subscriptionId, {
            cancel_at_period_end: true
        });

        res.json({ 
            success: true, 
            cancelAt: subscription.cancel_at 
        });
    } catch (error) {
        console.error('Error cancelling subscription:', error);
        res.status(500).json({ error: error.message });
    }
});

// ===== REFUND PAYMENT =====
// Issue a refund for a payment
app.post('/api/refund-payment', async (req, res) => {
    try {
        const { paymentIntentId, amount } = req.body;

        const refund = await stripe.refunds.create({
            payment_intent: paymentIntentId,
            amount: amount // Optional: partial refund amount in cents
        });

        res.json({ success: true, refund: refund });
    } catch (error) {
        console.error('Error processing refund:', error);
        res.status(500).json({ error: error.message });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📡 Webhook endpoint: http://localhost:${PORT}/webhook`);
});

// ===== ENVIRONMENT VARIABLES (.env file) =====
/*
STRIPE_SECRET_KEY=sk_test_YOUR_SECRET_KEY_HERE
STRIPE_WEBHOOK_SECRET=whsec_YOUR_WEBHOOK_SECRET_HERE
CLIENT_URL=http://localhost:8080
PORT=3000
*/

// ===== DEPLOYMENT OPTIONS =====
/*
1. Traditional Server:
   - Deploy to Heroku, DigitalOcean, AWS EC2, etc.
   - Ensure HTTPS for production
   - Set environment variables in hosting platform

2. Serverless Functions:
   - Vercel Functions: api/create-checkout-session.js
   - Netlify Functions: functions/create-checkout-session.js
   - AWS Lambda + API Gateway
   
3. Testing Locally:
   - Install Stripe CLI: https://stripe.com/docs/stripe-cli
   - Forward webhooks: stripe listen --forward-to localhost:3000/webhook
   - Copy webhook signing secret to .env file
*/
