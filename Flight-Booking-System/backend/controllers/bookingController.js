const Booking = require('../models/Booking');
const Flight = require('../models/Flight');

exports.bookFlight = async (req, res) => {
  try {
    const { flightId, seatsBooked } = req.body;
    const userId = req.user; 

    const flight = await Flight.findById(flightId);
    if (!flight) return res.status(404).json({ message: "Flight not found" });

    if (flight.availableSeats < seatsBooked) {
      return res.status(400).json({ message: "Not enough seats available" });
    }

    flight.availableSeats -= seatsBooked;
    await flight.save();

    const booking = new Booking({
      user: userId,
      flight: flightId,
      seatsBooked,
      totalPrice: flight.price * seatsBooked
    });

    await booking.save();
    res.status(201).json({ message: "Booking confirmed!", booking });

  } catch (err) {
    res.status(500).json({ message: "Booking failed", error: err.message });
  }
};

exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user }).populate('flight');
    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Error fetching bookings" });
  }
};