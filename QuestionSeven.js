const asyncAdd = (a, b, callback) => {
  setTimeout(() => {
    if (isNaN(a) || isNaN(b) || !a || !b) {
      callback("Its not a valid number");
    } else {
      callback(a + b);
    }
  }, 500);
};

const sumArray = (numbers, finalCallback) => {
  if (!Array?.isArray(numbers) || !numbers?.length) {
    finalCallback("Its not an valid array");
  }
  numbers?.forEach((_, ind) => {
    let groupNumberOne = ind === 0 ? 0 : ind + 1;
    let groupNumberTwo = groupNumberOne + 1;
    asyncAdd(
      numbers[groupNumberOne],
      numbers[groupNumberTwo],
      (callbackAns) => {
        console.log("✌️callbackAns --->", callbackAns);
      },
    );
  });
};

const cb = (err, result) => {
  if (err) return;
  console.log(result);
};

sumArray([1, 2, 3, 4], cb);
