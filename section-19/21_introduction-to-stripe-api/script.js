const response = await fetch(
  "https://api.stripe.com/v1/charges?limit=100&payment_intent=pi_3S7FhoQejmbJMlIq1pY9Kx2H",
  {
    headers: {
      Authorization:
        "Bearer STRIPE_SECRET_KEY",
    },
  }
);

const { data } = await response.json();

console.log(data);
