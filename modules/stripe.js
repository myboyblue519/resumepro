// modules/stripe.js - Global version, test mode
let stripe;
let elements;
let card;

function initCheckout(publishableKey, onSuccess) {
  stripe = Stripe(publishableKey);
  elements = stripe.elements();
  card = elements.create('card', {
    style: {
      base: {
        fontSize: '16px',
        color: '#424770'
      }
    }
  });
  card.mount('#card-element');

  // Test/simulated pay button
  const payBtn = document.getElementById('payButton');
  if (payBtn) {
    payBtn.onclick = (e) => {
      e.preventDefault();
      // Simulate success (real: stripe.confirmCardPayment)
      if (typeof onSuccess === 'function') {
        onSuccess();
      }
      if (typeof updateStatus === 'function') {
        updateStatus('Pro activated! (Test mode)');
      }
    };
  }
}
