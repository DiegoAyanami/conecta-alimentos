const Reservation = require("../models/Reservation");
const Offer = require("../models/Offer");

exports.createReservation = async (req, res, next) => {
  try {
    const { offerId } = req.params;
    const userId = req.user.sub;

    // 🔹 1. Verificar que existe la oferta
    const offer = await Offer.findById(offerId);
    if (!offer) {
      return res.status(404).json({ message: "Oferta no encontrada" });
    }

    // 🔹 2. Evitar duplicados
    const existing = await Reservation.findOne({
      user: userId,
      offer: offerId,
      status: "activa"
    });

    if (existing) {
      return res.status(400).json({
        message: "Ya reservaste esta oferta"
      });
    }

    // 🔹 3. Validar stock
    if (!offer.quantity || offer.quantity <= 0) {
      return res.status(400).json({
        message: "No hay stock disponible"
      });
    }

    // 🔹 4. Crear reserva
    const reservation = await Reservation.create({
      user: userId,
      offer: offerId
    });

    // 🔹 5. Reducir stock
    offer.quantity -= 1;
    await offer.save();

    res.status(201).json(reservation);

  } catch (err) {
    next(err);
  }
};

// 🔹 Obtener mis reservas
exports.getMyReservations = async (req, res, next) => {
  try {
    const reservations = await Reservation.find({ user: req.user.sub })
      .populate("offer");

    res.json(reservations);
  } catch (err) {
    next(err);
  }
};