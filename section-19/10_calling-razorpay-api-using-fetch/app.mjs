const authToken =
  btoa('rzp_live_RDXodtsNe8rhJ3:tvm7p8TEfK1YadQgmmp8SeIp');

const response = await fetch("https://api.razorpay.com/v1/payments?count=4", {
  headers: {
    Authorization: `Basic ${authToken}`,
  },
});

const data = await response.json();

console.log(data);
