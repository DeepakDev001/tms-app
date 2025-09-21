const mongoose = require("mongoose");
const { Schema } = mongoose;

const taskSchema = new Schema(
    {
        taskId: { type: String, unique: true },
        title: { type: String, required: true },
        description: { type: String, required: true },
        dueDate: { type: Date, required: true },
        status: {
            type: String,
            enum: ["pending", "completed"],
            default: "pending",
        },
        priority: {
            type: String,
            enum: ["low", "medium", "high"],
            default: "medium",
        },
        assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "user" },
        createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    },
    {
        timestamps: true,
    }
);

//==== Generate Task ID 
taskSchema.pre("save", async function (next) {
    if (!this.taskId) {
        this.taskId = `TSK${Date.now()}${Math.floor(1000 + Math.random() * 9000)}`;
    }
    next();
});

module.exports = taskSchema;
