const placeOrder = (orderName, callback) => {
  console.log(`Order placed for ${orderName}`);

  setTimeout(() => {
    console.log(`Preparing order ${orderName}`);
    callback();
  }, 2000);
};

const orderReady = (orderItem) => console.log(`${orderItem} is ready!`);

placeOrder("Mann", () => orderReady("pizza"));
