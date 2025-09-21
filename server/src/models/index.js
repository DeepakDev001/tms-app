const mongoose = require("mongoose");

//=== user
const userSchema = require("./user/user.schema");
exports.userModel = mongoose.model("user", userSchema);

//===== Task
const taskSchema = require("./task/task.schema");
exports.taskModel = mongoose.model("task", taskSchema);