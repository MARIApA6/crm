const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: { type: String, require: true },
    email: { type: string, require: true },
    createAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("User", userSchema);