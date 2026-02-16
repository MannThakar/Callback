const logIn = (userName, password, callback) => {
  console.log("Loading......");
  setTimeout(() => {
    if (password !== "1234") {
      callback("invalid password");
      return;
    } else {
      callback(undefined, userName);
    }
  }, 1000);
};

const getProfile = (userName, callback) => {
  setTimeout(() => {
    callback({
      userName,
      age: 22,
    });
  }, 1000);
};

logIn("Mann", "1234", (err, userName) => {
  if (err) console.log(err);
  getProfile(userName, (err, profile) => {
    if (err) console.log(err);
  });
});
