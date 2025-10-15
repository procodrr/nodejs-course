import Razorpay from "razorpay";

const rzpInstance = new Razorpay({
  key_id: "rzp_live_RDcHlhkwy3qkDo",
  key_secret: "X7Tp2bkNLAYEZwYSlcVk9kNS",
});

const data = await rzpInstance.payments.fetch('pay_RDZGdvsWYfmgJR')
console.log(data);

// const data = await rzpInstance.orders.fetch('order_RBY4POLsPmqBlF')
// console.log(data);
