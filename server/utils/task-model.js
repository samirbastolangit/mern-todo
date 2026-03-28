const mongoose = require("mongoose");
const taskSchema = new  mongoose.Schema({
        title:{
                type: String,
                required: true,
        },
        status:{
                type: String,
                required: true,
        },
        importance:{
                type: String,
                required: true,
        },
        date:{
                type: String,
                required: true,
        },
        description:{
                type: String,
        },
        // Link task to user
        userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "RegisteredUser",
        required: true,
    },
    });

const taskModel = new mongoose.model("UserTasks", taskSchema);

module.exports = taskModel;