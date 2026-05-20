const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const paypal = require('@paypal/checkout-server-sdk');

// PayPal environment setup
let paypalClient;
if (process.env.PAYPAL_MODE === 'live') {
  paypalClient = new paypal.core.LiveEnvironment();
} else {
  paypalClient = new paypal.core.SandboxEnvironment(
    process.env.PAYPAL_CLIENT_ID,
    process.env.PAYPAL_CLIENT_SECRET
  );
}
const paypalRequest = new paypal.core.PayPalHttpClient(paypalClient);

app.post('/create-payment', async (req, res) => {
  const { amount, currency, paymentMethod, donor } = req.body;

  if (paymentMethod === 'stripe') {
    try {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [{
          price_data: {
            currency: currency.toLowerCase(),
            product_data: { name: 'Qurbani Donation' },
            unit_amount: Math.round(amount * 100), // amount in cents
          },
          quantity: 1,
        }],
        mode: 'payment',
        success_url: `${process.env.FRONTEND_URL}/donation-success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${process.env.FRONTEND_URL}/donation-cancel`,
        metadata: { donor_name: donor.name, donor_email: donor.email },
      });
      res.json({ sessionUrl: session.url });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  } 
  else if (paymentMethod === 'paypal') {
    const request = new paypal.orders.OrdersCreateRequest();
    request.requestBody({
      intent: 'CAPTURE',
      purchase_units: [{
        amount: { currency_code: currency, value: amount.toString() },
        description: 'Qurbani Donation',
        custom_id: JSON.stringify(donor),
      }],
      application_context: {
        return_url: `${process.env.FRONTEND_URL}/donation-success`,
        cancel_url: `${process.env.FRONTEND_URL}/donation-cancel`,
      },
    });
    try {
      const order = await paypalClient.execute(request);
      const approvalUrl = order.result.links.find(l => l.rel === 'approve').href;
      res.json({ approvalUrl });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  } else {
    res.status(400).json({ error: 'Invalid payment method' });
  }
});