const once = (callback) => {
  let hasRan = false;
  if (hasRan) {
    return;
  } else {
    hasRan = true;
    return callback;
  }
};

const fn = once(() => console.log("Hello"));

fn(); // Hello
fn(); // nothing
fn(); // nothing
