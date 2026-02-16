function myFilter(arr, callback) {
  const result = [];
  arr?.forEach((element) => {
    const res = callback(element);
    if (res) result?.push(element);
  });

  return result;
}

const result = myFilter([1, 2, 3, 4], (num) => num % 2 === 0);
console.log("✌️result --->", result);
