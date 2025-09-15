const router = require('express').Router();
const bodyParser = require("body-parser");
const { errorWrapper } = require('../../utils/commonFunctions'); 
const {  initiatePaymentIntent, verifyPaymentAndUpdateStatus } = require('../controllers/payment');
const checkAuth = require('../middlewares/checkAuth');

// router.post('/listen',bodyParser.raw({ type: "application/json" }) ,errorWrapper(verifyPaymentAndUpdateStatus));
router.post('/create', checkAuth, errorWrapper(initiatePaymentIntent)); 

module.exports = router; 