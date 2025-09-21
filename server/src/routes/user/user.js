const app = require("express")();
const userController = require("../../controllers/user/user.controller");

app.route("/userId").post(userController.registerUser);
app.route("/getList").get(userController.getAllUsers);
app.route("/byId").post(userController.loginUser);


module.exports = app;