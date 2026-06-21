const mongoose = require("mongoose");

const gigSchema = new mongoose.Schema({
    name: String,
    age: Number,
    email: String
});

module.exports = mongoose.model("gigmodel", gigSchema);

//exporting Student modelk and export in Controller.js, agar controller ko lagega to karenge nahi to nahi
