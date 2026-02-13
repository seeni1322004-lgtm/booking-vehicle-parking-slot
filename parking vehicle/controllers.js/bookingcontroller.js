const Booking = require('../../models/Booking');
const ParkingSlot = require('../../models/ParkingSlot');

exports.createBooking = async (req, res) => {
  try {
    const { userId, slotId, startTime, endTime } = req.body;

    const slot = await ParkingSlot.findById(slotId);
    if (!slot || !slot.isAvailable) {
      return res.status(400).json({ message: "Slot not available" });
    }

    const booking = new Booking({ userId, slotId, startTime, endTime });
    await booking.save();

    slot.isAvailable = false;
    await slot.save();

    res.status(201).json({ message: "Booking confirmed", booking });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
