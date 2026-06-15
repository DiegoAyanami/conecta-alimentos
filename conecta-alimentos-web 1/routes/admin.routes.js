const router = require('express').Router();
const adminController = require('../controllers/admin.controller');
const requireAuth = require('../middlewares/auth.middleware');
const requireRole = require('../middlewares/role.middleware');

// Todas las rutas admin requieren estar autenticado como admin
router.use(requireAuth, requireRole('admin'));

// Stats generales
router.get('/stats',              adminController.getStats);

// Usuarios
router.get('/users',              adminController.getUsers);
router.put('/users/:id/role',     adminController.updateRole);
router.put('/users/:id/toggle',   adminController.toggleActive);

// Ofertas
router.get('/offers',             adminController.getOffers);

module.exports = router;
