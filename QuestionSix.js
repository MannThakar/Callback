const userData = {
  id: 11011,
  name: "mann",
};

const register = (userData, callback) => {
  setTimeout(() => {
    callback(userData);
  }, 1000);
};

const verifyEmail = (userId, callback) => {
  if (!userId) return;
  setTimeout(() => {
    callback(userId);
  }, 1000);
};

const login = (userId, callback) => {
  setTimeout(() => {
    callback(userId);
  }, 1000);
};

register(userData, (userData) => {
  console.log("User registered");
  verifyEmail(userData?.id ?? null, (userId) => {
    console.log("Email verified");
    login(userId, () => {
      console.log("User logged in");
      console.log("All steps completed");
    });
  });
});
