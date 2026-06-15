const User = require('../models/User');
const Offer = require('../models/Offer');

// ── GET /api/admin/stats ──────────────────────────────────────────────────────
exports.getStats = async (req, res, next) => {
  try {
    const [totalOfertas, totalUsuarios, totalComercios] = await Promise.all([
      Offer.countDocuments(),
      User.countDocuments({ role: 'user' }),
      User.countDocuments({ role: 'commerce' }),
    ]);

    res.json({ totalOfertas, totalUsuarios, totalComercios });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/admin/users ──────────────────────────────────────────────────────
exports.getUsers = async (req, res, next) => {
  try {
    const users = await User.find()
      .select('-passwordHash')
      .sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    next(err);
  }
};

// ── PUT /api/admin/users/:id/role ─────────────────────────────────────────────
// Cambiar rol de un usuario
exports.updateRole = async (req, res, next) => {
  try {
    const { role } = req.body;
    const allowed = ['user', 'commerce', 'admin'];

    if (!allowed.includes(role)) {
      return res.status(400).json({ message: 'Rol inválido' });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    ).select('-passwordHash');

    if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });

    res.json(user);
  } catch (err) {
    next(err);
  }
};

// ── PUT /api/admin/users/:id/toggle ──────────────────────────────────────────
// Activar / desactivar usuario
exports.toggleActive = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });

    user.isActive = !user.isActive;
    await user.save();

    res.json({ id: user._id, isActive: user.isActive });
  } catch (err) {
    next(err);
  }
};

// ── GET /api/admin/offers ─────────────────────────────────────────────────────
exports.getOffers = async (req, res, next) => {
  try {
    const offers = await Offer.find()
      .populate('commerce', 'email')
      .sort({ createdAt: -1 });
    res.json(offers);
  } catch (err) {
    next(err);
  }
};
