const express = require('express');
const app = express();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const paypal = require('@paypal/checkout-server-sdk');

app.use(express.json());

// FIXED: Properly passing credentials to both environments
let paypalEnv;
if (process.env.PAYPAL_MODE === 'live') {
  paypalEnv = new paypal.core.LiveEnvironment(
    process.env.PAYPAL_CLIENT_ID,
    process.env.PAYPAL_CLIENT_SECRET
  );
} else {
  paypalEnv = new paypal.core.SandboxEnvironment(
    process.env.PAYPAL_CLIENT_ID,
    process.env.PAYPAL_CLIENT_SECRET
  );
}
// This is the active instance wrapper that processes HTTP executions
const paypalClient = new paypal.core.PayPalHttpClient(paypalEnv);

app.post('/create-payment', async (req, res) => {
  const { amount, currency, paymentMethod, donor } = req.body;

  // Basic request body validation guardrails
  if (!amount || !currency || !donor || !donor.email) {
    return res.status(400).json({ error: 'Missing required checkout payload fields.' });
  }

  // --- STRIPE GATEWAY FLOW ---
  if (paymentMethod === 'stripe') {
    try {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [{
          price_data: {
            currency: currency.toLowerCase(),
            product_data: { 
              name: 'Qurbani Donation',
              description: `Donation by ${donor.name || 'Anonymous'}`
            },
            unit_amount: Math.round(parseFloat(amount) * 100), // Ensures clean integer parsing
          },
          quantity: 1,
        }],
        mode: 'payment',
        success_url: `${process.env.FRONTEND_URL}/donation-success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${process.env.FRONTEND_URL}/donation-cancel`,
        customer_email: donor.email, // Pre-fills checkout box seamlessly for users
        metadata: { 
          donor_name: donor.name || 'Anonymous', 
          donor_email: donor.email 
        },
      });
      
      return res.json({ sessionUrl: session.url });
    } catch (err) {
      console.error('Stripe Exception:', err);
      return res.status(500).json({ error: 'Failed to create Stripe payment gateway session.' });
    }
  } 
  
  // --- PAYPAL GATEWAY FLOW ---
  else if (paymentMethod === 'paypal') {
    const request = new paypal.orders.OrdersCreateRequest();
    
    // Safety guard to avoid breaking PayPal's strict 127-character custom_id limit
    const truncatedDonorInfo = `${donor.name || 'Anon'} (${donor.email})`.substring(0, 120);

    request.requestBody({
      intent: 'CAPTURE',
      purchase_units: [{
        amount: { 
          currency_code: currency.toUpperCase(), 
          value: parseFloat(amount).toFixed(2) // PayPal demands explicit decimal string formats (e.g. "15.00")
        },
        description: 'Qurbani Donation',
        custom_id: truncatedDonorInfo, // FIXED: Truncated to avoid 400 validation failures
      }],
      application_context: {
        return_url: `${process.env.FRONTEND_URL}/donation-success`,
        cancel_url: `${process.env.FRONTEND_URL}/donation-cancel`,
        user_action: 'PAY_NOW', // Changes button copy on PayPal landing overlay page
        shipping_preference: 'NO_SHIPPING' // Removes distracting delivery inputs on donor view forms
      },
    });

    try {
      // FIXED: Invoking execution call directly on the actual client instance wrapper instead of environment references
      const order = await paypalClient.execute(request);
      const approvalUrl = order.result.links.find(l => l.rel === 'approve').href;
      
      return res.json({ approvalUrl, orderId: order.result.id });
    } catch (err) {
      console.error('PayPal Exception:', err);
      return res.status(500).json({ error: 'Failed to construct valid PayPal checkout request.' });
    }
  } 
  
  else {
    return res.status(400).json({ error: 'Invalid payment method option parameter passed.' });
  }
});