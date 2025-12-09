const mongoose = require("mongoose");

const patientSchema = mongoose.Schema({
    name: String,
    age: Number,
    gender: String,
    phone: String,
    email: String,
    address: String,
    condition: String,
    doctor: String,
    registeredAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Patient", patientSchema);