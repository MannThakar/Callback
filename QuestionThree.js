const calculate = (a, b, operationCallback) => {
  setTimeout(() => {
    operationCallback(a, b);
  }, 1000);
};

calculate(10, 5, (a, b) => a + b);
calculate(10, 5, (a, b) => a * b);
