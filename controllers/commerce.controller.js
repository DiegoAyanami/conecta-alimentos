const Offer = require('../models/Offer');

// ── GET /api/commerce/stats ──────────────────────────────────────────────────
// Devuelve estadísticas de las ofertas del comercio autenticado
exports.getStats = async (req, res, next) => {
  try {
    const now = new Date();
    const comercioId = req.user.sub;

    // Una sola consulta para todas las ofertas del comercio
    const offers = await Offer.find({ commerce: comercioId });

    const total    = offers.length;
    const activas  = offers.filter(o => o.expirationDate && new Date(o.expirationDate) >= now).length;
    const vencidas = offers.filter(o => o.expirationDate && new Date(o.expirationDate) < now).length;

    // Próximas a vencer: expiran en los próximos 3 días
    const en3dias = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000);
    const porVencer = offers.filter(o =>
      o.expirationDate &&
      new Date(o.expirationDate) >= now &&
      new Date(o.expirationDate) <= en3dias
    ).length;

    // Últimas 3 ofertas creadas
    const recientes = await Offer.find({ commerce: comercioId })
      .sort({ createdAt: -1 })
      .limit(3)
      .select('title expirationDate category price createdAt');

    res.json({ total, activas, vencidas, porVencer, recientes });
  } catch (err) {
    next(err);
  }
};
