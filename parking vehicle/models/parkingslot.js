const mongoose = require('mongoose');

const parkingSlotSchema = new mongoose.Schema({
  location: { type: String, required: true },
  slotNumber: { type: Number, required: true },
  isAvailable: { type: Boolean, default: true },
  pricePerHour: { type: Number, required: true }
});

module.exports = mongoose.model('ParkingSlot', parkingSlotSchema);
