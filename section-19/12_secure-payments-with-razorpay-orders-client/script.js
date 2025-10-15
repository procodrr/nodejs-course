const button = document.querySelector("button");

button.addEventListener("click", () => {
  const rzp = new Razorpay({
    key: "rzp_live_RDcHlhkwy3qkDo",
    // key: "rzp_test_zwmTLiXv4oRzFL",
    amount: 100,
    description: "My first test payment.",
    name: "ProCodrr Labs",
    order_id: 'order_RDeFc1qt1BrBTn',
    // currency: "USD",
    image: "http://localhost:5500/procodrr.png",
    theme: {
      color: "#a51e6fff",
    },
    prefill: {
      name: "Gaurav Kumar", //your customer's name
      email: "gaurav.kumar@example.com",
      contact: "+919876543210", //Provide the customer's phone number for better conversion rates
    },
    notes: {
      course: "Node.js",
      amount: 1,
    },
    handler: function (response) {
      console.log(response);
    },
  });

  rzp.on("payment.failed", function (response) {
    console.log(response);
  });

  rzp.open();
});
