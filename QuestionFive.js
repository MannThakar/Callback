function task1(cb) {
  setTimeout(() => cb(null, "A"), 1000);
}
function task2(cb) {
  setTimeout(() => cb(null, "B"), 2000);
}
function task3(cb) {
  setTimeout(() => cb(null, "C"), 1500);
}

const runParallel = (tasks, callback) => {
  tasks?.forEach((parentFunc) => {
    if (typeof parentFunc === "function") {
      parentFunc(finalCallback);
    }
  });
};

const finalCallback = (param1, param2) => {};

runParallel([task1, task2, task3], finalCallback);
