const mongoose = require('mongoose');

// Define the schema for a bank account
const accountSchema = new mongoose.Schema({
  accountNumber: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  ownerName: {
    type: String,
    required: true
  },
  balance: {
    type: Number,
    required: true,
    min: 0, // Ensure balance can never be negative at the DB level
    default: 0
  }
});

// Create and export the Mongoose model
module.exports = mongoose.model('Account', accountSchema);