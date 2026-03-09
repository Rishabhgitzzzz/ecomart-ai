const mongoose = require("mongoose");

const logSchema = new mongoose.Schema({
    module: { type: String },
    prompt: { type: String },
    response: { type: String },
});

const LogModel = mongoose.model("log", logSchema);
module.exports = { LogModel };