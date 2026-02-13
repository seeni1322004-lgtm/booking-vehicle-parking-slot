const ParkingSlot = require('../../models/ParkingSlot');

exports.getSlots = async (req, res) => {
  try {
    const slots = await ParkingSlot.find();
    res.json(slots);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addSlot = async (req, res) => {
  try {
    const { location, slotNumber, pricePerHour } = req.body;
    const slot = new ParkingSlot({ location, slotNumber, pricePerHour });
    await slot.save();
    res.status(201).json(slot);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
