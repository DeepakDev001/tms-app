const { Schema } = require("mongoose");

const userSchema = new Schema({
    userId: {
        type: String,
        index: true,
    },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["Admin", "User"], default: "User" },
}, {
    timestamps: true,
})

userSchema.pre("save", async function (next) {
    if (!this.userId) {
        this.userId = `USR${Date.now()}${Math.floor(1000 + Math.random() * 9000)}`;
    }
    next();
})

module.exports = userSchema;

