const router = require('express').Router();
const { errorWrapper } = require('../../utils/commonFunctions'); 
const { fetchOrders, fetchMyOrders, fetchOrderById } = require('../controllers/order');
const checkAuth = require('../middlewares/checkAuth');

router.get("/", checkAuth, errorWrapper(fetchOrders));
router.get("/my-order", checkAuth, errorWrapper(fetchMyOrders));
router.get("/:id", checkAuth, errorWrapper(fetchOrderById));

module.exports = router; 