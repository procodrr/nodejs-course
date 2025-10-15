import Razorpay from "razorpay";

const rzpInstance = new Razorpay({
  key_id: "rzp_live_RDcHlhkwy3qkDo",
  key_secret: "X7Tp2bkNLAYEZwYSlcVk9kNS",
});

const order = await rzpInstance.orders.create({
  amount: 800,
  currency: 'INR'
})

console.log(order);
