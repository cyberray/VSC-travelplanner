# 💳 Stripe Payment Quick Start

## ⚡ 5-Minute Setup

### 1️⃣ Get Stripe Account
```
https://dashboard.stripe.com/register
```

### 2️⃣ Copy API Keys
```javascript
// In script.js line 8552:
stripe = Stripe('pk_test_YOUR_KEY_HERE');

// In .env file:
STRIPE_SECRET_KEY=sk_test_YOUR_KEY_HERE
```

### 3️⃣ Create Products in Stripe
- Travel Pro: $9.99/month → Copy Price ID
- Travel Elite: $19.99/month → Copy Price ID  
- Travel Agency: $99.99/month → Copy Price ID

### 4️⃣ Update Price IDs
```javascript
// In script.js lines 8559-8568:
priceId: 'price_YOUR_PRICE_ID'
```

### 5️⃣ Start Backend
```bash
npm install
node stripe-backend-example.js
```

---

## 🧪 Test Payment

### Test Card Numbers
```
Success: 4242 4242 4242 4242
Decline: 4000 0000 0000 9995
```

### Test Flow
1. Click **💳 Premium** in nav
2. Choose plan
3. Click **Subscribe Now**
4. Enter test card: `4242 4242 4242 4242`
5. Complete checkout ✅

---

## 📊 Revenue Calculator

| Users | Plan Mix | Monthly Revenue |
|-------|----------|-----------------|
| 100   | $15 avg  | $1,500          |
| 500   | $15 avg  | $7,500          |
| 1,000 | $15 avg  | $15,000         |
| 5,000 | $15 avg  | $75,000         |

**Stripe Fees:** 2.9% + $0.30 per transaction

---

## 🔧 Backend Endpoints

```javascript
POST /api/create-checkout-session
// Creates subscription checkout

POST /api/create-payment-intent  
// One-time payments

POST /webhook
// Handles payment events
```

---

## 🎯 Production Checklist

- [ ] Complete Stripe business verification
- [ ] Switch to live API keys (`pk_live_...` and `sk_live_...`)
- [ ] Set up webhook endpoint (https://yourdomain.com/webhook)
- [ ] Enable payment methods in Stripe dashboard
- [ ] Test with real card (small amount)
- [ ] Set up SSL certificate (HTTPS)
- [ ] Configure environment variables on hosting
- [ ] Add refund/cancellation policies
- [ ] Set up email confirmations

---

## 🆘 Common Issues

**"Stripe is not defined"**
→ Add Stripe.js to index.html:
```html
<script src="https://js.stripe.com/v3/"></script>
```

**"Invalid API key"**
→ Check you're using correct key:
- Frontend: `pk_test_...` or `pk_live_...`
- Backend: `sk_test_...` or `sk_live_...`

**Webhooks not working**
→ Verify webhook secret in .env:
```bash
stripe listen --forward-to localhost:3000/webhook
```

---

## 📚 Key Files

| File | Purpose |
|------|---------|
| `script.js` | Frontend Stripe integration |
| `stripe-backend-example.js` | Backend payment processing |
| `STRIPE_PAYMENT_GUIDE.md` | Complete setup documentation |
| `.env.example` | Environment variables template |
| `payment-success.html` | Success page after payment |

---

## 💡 Pro Tips

1. **Free Trial:** Offer 14-day trial in checkout
2. **Customer Portal:** Let users manage subscriptions
3. **Webhooks:** Handle payment events automatically
4. **Test Mode:** Use test cards before going live
5. **Mobile:** Payment forms are mobile-optimized
6. **Security:** Never expose secret key in frontend

---

## 🚀 Go Live

```bash
# 1. Get live keys from Stripe Dashboard
# 2. Update frontend
stripe = Stripe('pk_live_YOUR_KEY');

# 3. Update backend .env
STRIPE_SECRET_KEY=sk_live_YOUR_KEY

# 4. Deploy backend to production
# 5. Start accepting payments! 💰
```

---

**Need help?** See `STRIPE_PAYMENT_GUIDE.md` for detailed instructions.
