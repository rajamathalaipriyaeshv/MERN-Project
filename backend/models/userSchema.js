const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true,"Name is required"],
        trim: true,
        minlength: [3,"Name must contain 3 letters"]
    },
    email: {
        type: String,
        required: [true,"Email is required"],
        trim: true,
        unique: true,
        lowercase: true
    },
    pass: {
        type: String,
        required: [true,"Name is required"],
        minlength: [8,"Password must contain 8 char"]
    },
    age: {
        type: Number,
        required: [true,"Age is required"],
        min:[18,"Age must be atleast 18"]
    },
    role:{
        type: String,
        default: "user"
    },
    profilekey:{
        type: String,
        default: null
    }
})

module.exports = mongoose.model("User",userSchema)