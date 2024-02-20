const auth = require("../controllers/authentificationController");
const route = require("express").Router();

route.get("/verify/:codeVerification", auth.verif);
route.post("/login", auth.login);
route.post("/logout", auth.logout);
route.post("/verifyRefreshToken", auth.verifyRefreshToken);
route.post("/forgotPassword", auth.forgotPassword);
route.post("/reset/:resetToken", auth.resetPassword);

module.exports = route;