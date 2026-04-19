# Mindfully Yours: Monetization Strategy & Technical Roadmap

This document outlines the business model for charging $0.99 per content experience, with a 70% creator / 30% platform revenue split.

## 1. The Revenue Model
- **Unit Price:** $0.99 (USD) per download/permanent access.
- **Revenue Split:**
  - **Creator (70%):** $0.693 per sale.
  - **Platform (30%):** $0.297 per sale.

## 2. Solving the "Micro-Transaction" Challenge
**Problem:** Standard payment processors (e.g., Stripe) charge ~$0.30 + 2.9% per transaction. 
- On a $0.99 charge, the fee is ~$0.33. 
- **Total Revenue remaining:** $0.66. 
- This means the platform would lose money after paying the creator their $0.69.

**Solution: The "Mindful Coins" System**
Instead of charging $0.99 for every single piece of content, users buy coins in bundles:
- **Starter Pack:** $9.99 for 10 Mindful Coins (effectively $0.99/ea).
- **Harmony Pack:** $19.99 for 25 Mindful Coins (effectively $0.80/ea).
- **Serenity Pack:** $49.99 for 75 Mindful Coins (effectively $0.66/ea).

**Benefit:** You only pay the transaction fee once when the user tops up their wallet, making the $0.99 micro-sale highly profitable.

## 3. Technical Facilitation (How to Build it)

### A. The Payment Gateway (Stripe Connect)
Use **Stripe Connect (Marketplace model)** to automate the 70/30 split.
1. **Onboarding:** Creators link their bank accounts via your Creator Portal.
2. **Transfer:** When a user "spends" a Mindful Coin, the platform instantly triggers a transfer of $0.69 to the creator’s Stripe account.
3. **Payouts:** Stripe handles the global payouts, tax compliance (1099/VAT), and currency conversions.

### B. Access Control (Digital Rights Management)
To prevent unauthorized access to the 4K/Binaural files:
1. **Preview Mode:** Show a low-resolution watermarked version of the photo and a 30-second low-bitrate audio clip for free.
2. **The Purchase:** User clicks "Unlock with 1 Mindful Coin."
3. **Secure Delivery:** Your backend (Node.js/Next.js) verifies the credit balance and generates a **Signed URL** from AWS S3 or Cloudinary. This link expires after 60 minutes, preventing the file from being shared publicly.

## 4. Alternate Revenue Streams
- **B2B Licensing:** Charge $49/month for commercial use (waiting rooms, spas).
- **Creator Subscriptions:** Allow fans to subscribe to a specific "Founding Creator" for $4.99/month for unlimited access to *their* local content only.

## 5. Current Implementation Status
- **Backend/DB:** Supabase (PostgreSQL) - **Initialized at thwmuuqsbjbdiwalgthi.supabase.co**
- **Wallet System:** Mindful Coins (Procedures `handle_top_up`, `process_unlock`, `process_refund` deployed).
- **Frontend Prototype:** Interactive player with lock/unlock flow.

## 6. Next Steps
