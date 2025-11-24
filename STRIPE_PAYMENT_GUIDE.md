# 💳 Stripe Payment Integration Guide

## Complete Setup for Accepting Payments in Windsurf Travel

This guide walks you through setting up Stripe to accept payments for premium subscriptions and one-time services in your travel app.

---

## 📋 Table of Contents
1. [Create Stripe Account](#1-create-stripe-account)
2. [Get API Keys](#2-get-api-keys)
3. [Create Products & Pricing](#3-create-products--pricing)
4. [Frontend Setup](#4-frontend-setup)
5. [Backend Setup](#5-backend-setup)
6. [Testing](#6-testing)
7. [Going Live](#7-going-live)
8. [Webhooks Configuration](#8-webhooks-configuration)

---

## 1. Create Stripe Account

### Sign Up
1. Go to [stripe.com/register](https://dashboard.stripe.com/register)
2. Fill in your business information
3. Verify your email address
4. Complete business verification (required for live payments)

### Benefits
- ✅ No setup fees
- ✅ No monthly fees
- ✅ Pay only when you earn: 2.9% + $0.30 per transaction
- ✅ Free test environment

---

## 2. Get API Keys

### Access Your Keys
1. Log into [Stripe Dashboard](https://dashboard.stripe.com)
2. Click **Developers** → **API keys**
3. You'll see two types of keys:

#### Test Keys (for development)
- **Publishable key**: `pk_test_...` (safe to use in frontend)
- **Secret key**: `sk_test_...` (keep private, backend only)

#### Live Keys (for production)
- **Publishable key**: `pk_live_...`
- **Secret key**: `sk_live_...`

### Update Your Code
**File: `script.js` (Line ~8552)**
```javascript
// Replace this line:
stripe = Stripe('pk_test_YOUR_PUBLISHABLE_KEY_HERE');

// With your actual key:
stripe = Stripe('pk_test_51Abc123...');
```

---

## 3. Create Products & Pricing

### Monthly Subscription Plans

#### Travel Pro - $9.99/month
1. Go to [Products](https://dashboard.stripe.com/test/products)
2. Click **+ Add product**
3. Fill in:
   - **Name**: Travel Pro
   - **Description**: Unlimited itineraries, ad-free, priority support
   - **Pricing**: $9.99 USD
   - **Billing period**: Monthly
   - **Recurring**
4. Click **Save product**
5. Copy the **Price ID** (starts with `price_...`)

#### Travel Elite - $19.99/month
Repeat above steps with:
- **Name**: Travel Elite
- **Pricing**: $19.99 USD
- Features: AI recommendations, price alerts, exclusive deals

#### Travel Agency - $99.99/month
Repeat above steps with:
- **Name**: Travel Agency
- **Pricing**: $99.99 USD
- Features: White-label, API access, team tools

### Update Price IDs in Code
**File: `script.js` (Lines ~8559-8568)**
```javascript
const premiumPlans = {
    basic: {
        priceId: 'price_ABC123...', // Replace with Travel Pro Price ID
    },
    pro: {
        priceId: 'price_DEF456...', // Replace with Travel Elite Price ID
    },
    enterprise: {
        priceId: 'price_GHI789...', // Replace with Travel Agency Price ID
    }
};
```

### One-Time Services (Optional)
For custom itinerary planning, consultation, etc., you can:
1. Create products without recurring billing
2. Use Payment Intents (already implemented in code)
3. Set fixed prices or let backend calculate dynamically

---

## 4. Frontend Setup

Your frontend is **already configured**! Here's what's included:

### Features Implemented
- ✅ Stripe.js library loaded in `index.html`
- ✅ Premium pricing page with subscription plans
- ✅ One-time service purchases
- ✅ Payment form UI with Stripe Elements
- ✅ Secure card input fields
- ✅ Error handling

### Access Premium Page
- Click **💳 Premium** in navigation menu
- Or call `showStripePricing()` function

---

## 5. Backend Setup

You **MUST** create a backend server to handle payments securely. Never expose your Secret Key in frontend code.

### Quick Setup Options

#### Option A: Node.js + Express (Recommended)
See `stripe-backend-example.js` for complete code.

**Installation:**
```bash
npm install express stripe dotenv cors
```

**Run Server:**
```bash
node stripe-backend-example.js
```

#### Option B: Serverless Functions

**Vercel Functions** (`api/create-checkout-session.js`):
```javascript
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

export default async function handler(req, res) {
    const { priceId } = req.body;
    
    const session = await stripe.checkout.sessions.create({
        line_items: [{ price: priceId, quantity: 1 }],
        mode: 'subscription',
        success_url: 'https://yoursite.com/success',
        cancel_url: 'https://yoursite.com/cancel',
    });
    
    res.json({ id: session.id });
}
```

**Netlify Functions** (`functions/create-checkout-session.js`):
Similar structure, deploy to Netlify with environment variables.

### Required Endpoints

Your backend needs these routes:

1. **POST /api/create-checkout-session**
   - Creates subscription checkout
   - Returns session ID

2. **POST /api/create-payment-intent**
   - Creates one-time payment
   - Returns client secret

3. **POST /webhook**
   - Handles Stripe events
   - Grants/revokes access

### Environment Variables
Create `.env` file (never commit to Git):
```
STRIPE_SECRET_KEY=sk_test_YOUR_KEY
STRIPE_WEBHOOK_SECRET=whsec_YOUR_WEBHOOK_SECRET
CLIENT_URL=http://localhost:8080
PORT=3000
```

---

## 6. Testing

### Test Cards
Use these card numbers in test mode:

| Card Number | Result |
|------------|--------|
| `4242 4242 4242 4242` | Success |
| `4000 0000 0000 9995` | Decline |
| `4000 0000 0000 0002` | Card declined |
| `4000 0027 6000 3184` | 3D Secure authentication |

**Expiry**: Any future date  
**CVC**: Any 3 digits  
**ZIP**: Any 5 digits

### Testing Flow
1. Start your backend server
2. Open app in browser
3. Click **💳 Premium**
4. Select a plan
5. Click **Subscribe Now**
6. Use test card `4242 4242 4242 4242`
7. Complete checkout
8. Check Stripe Dashboard → Payments for confirmation

### Webhook Testing (Local)
```bash
# Install Stripe CLI
# Windows: scoop install stripe
# Mac: brew install stripe/stripe-cli/stripe

# Login
stripe login

# Forward webhooks to local server
stripe listen --forward-to localhost:3000/webhook

# Copy webhook signing secret and add to .env
```

---

## 7. Going Live

### Complete Business Verification
1. Go to [Stripe Dashboard → Settings → Business Details](https://dashboard.stripe.com/settings/account)
2. Provide:
   - Business type
   - Tax ID (EIN/SSN)
   - Bank account for payouts
   - Identity verification documents

### Switch to Live Keys
**In `script.js`:**
```javascript
// Change from test key:
stripe = Stripe('pk_test_...');

// To live key:
stripe = Stripe('pk_live_...');
```

**In backend `.env`:**
```
# Change from:
STRIPE_SECRET_KEY=sk_test_...

# To:
STRIPE_SECRET_KEY=sk_live_...
```

### Enable Payment Methods
1. Go to [Stripe Dashboard → Settings → Payment Methods](https://dashboard.stripe.com/settings/payment_methods)
2. Enable:
   - ✅ Cards (Visa, Mastercard, Amex)
   - ✅ Google Pay
   - ✅ Apple Pay
   - ✅ Link (Stripe's instant checkout)

### Update Success/Cancel URLs
Update your backend with production URLs:
```javascript
success_url: 'https://yourdomain.com/success',
cancel_url: 'https://yourdomain.com/cancel',
```

---

## 8. Webhooks Configuration

### Why Webhooks?
Webhooks notify your server when payments succeed, subscriptions change, or payments fail.

### Setup in Stripe Dashboard
1. Go to [Developers → Webhooks](https://dashboard.stripe.com/test/webhooks)
2. Click **+ Add endpoint**
3. **Endpoint URL**: `https://yourdomain.com/webhook`
4. **Events to listen for**:
   - `checkout.session.completed`
   - `invoice.payment_succeeded`
   - `invoice.payment_failed`
   - `customer.subscription.deleted`
   - `customer.subscription.updated`
5. Click **Add endpoint**
6. Copy **Signing secret** and add to `.env`

### Handle Webhook Events
See `stripe-backend-example.js` for complete webhook handler code.

**Key actions:**
- Grant premium access on successful payment
- Send email receipts
- Revoke access when subscription cancels
- Retry failed payments

---

## 💰 Revenue Estimates

### Subscription Revenue (Monthly Recurring)

| Subscribers | Avg Plan Price | Monthly Revenue | Annual Revenue |
|------------|----------------|-----------------|----------------|
| 100 | $15/month | $1,500 | $18,000 |
| 500 | $15/month | $7,500 | $90,000 |
| 1,000 | $15/month | $15,000 | $180,000 |
| 5,000 | $15/month | $75,000 | $900,000 |

### One-Time Services Revenue

| Service | Price | Sales/Month | Monthly Revenue |
|---------|-------|-------------|-----------------|
| Custom Itinerary | $49.99 | 20 | $999.80 |
| Consultation | $29.99 | 50 | $1,499.50 |
| Premium Support | $79.99 | 10 | $799.90 |
| **Total** | - | 80 | **$3,299.20** |

### Combined Example (1,000 subscribers)
- Subscription revenue: $15,000/month
- One-time services: $3,299/month
- **Total: $18,299/month**
- Stripe fees (2.9% + $0.30): ~$550/month
- **Net revenue: ~$17,750/month**

---

## 🎯 Best Practices

### Security
1. ✅ Never expose Secret Key in frontend
2. ✅ Use HTTPS for production
3. ✅ Verify webhook signatures
4. ✅ Store keys in environment variables
5. ✅ Use Stripe's client libraries (don't build your own)

### User Experience
1. ✅ Clear pricing presentation
2. ✅ Show security badges
3. ✅ Offer free trial (14 days)
4. ✅ Allow easy cancellation
5. ✅ Send email confirmations
6. ✅ Provide customer portal for subscription management

### Compliance
1. ✅ Add privacy policy
2. ✅ Include terms of service
3. ✅ Display refund policy
4. ✅ Comply with PCI DSS (Stripe handles this)
5. ✅ Follow local tax laws

---

## 🆘 Troubleshooting

### "Stripe is not defined"
- Ensure Stripe.js is loaded: `<script src="https://js.stripe.com/v3/"></script>`
- Check browser console for errors

### "Invalid API key"
- Verify you copied the correct key from Dashboard
- Check for extra spaces or characters
- Ensure using `pk_` key in frontend, `sk_` key in backend

### Webhooks not firing
- Check endpoint URL is publicly accessible
- Verify webhook signing secret in `.env`
- Use Stripe CLI for local testing: `stripe listen --forward-to localhost:3000/webhook`

### Payments not going through
- Test with `4242 4242 4242 4242` in test mode
- Check Stripe Dashboard → Logs for error messages
- Verify backend server is running

---

## 📚 Additional Resources

- [Stripe Documentation](https://stripe.com/docs)
- [Checkout Quickstart](https://stripe.com/docs/checkout/quickstart)
- [Testing Guide](https://stripe.com/docs/testing)
- [Webhooks Guide](https://stripe.com/docs/webhooks)
- [Subscription Billing](https://stripe.com/docs/billing/subscriptions/overview)
- [Stripe CLI](https://stripe.com/docs/stripe-cli)

---

## 🎉 You're Ready!

Your Windsurf Travel app now has:
- ✅ Professional payment system
- ✅ Subscription billing
- ✅ One-time service purchases
- ✅ Secure checkout
- ✅ Customer portal
- ✅ Webhook handling

**Next steps:**
1. Complete Stripe account verification
2. Set up backend server
3. Test with test cards
4. Switch to live keys
5. Start accepting payments! 💸

---

**Need help?** Contact Stripe support at [support.stripe.com](https://support.stripe.com)
