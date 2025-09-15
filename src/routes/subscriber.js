/* eslint-disable max-len */
const router = require("express").Router();
const { errorWrapper } = require("../../utils/commonFunctions");
const { fetchServiceProviderSubscribers, fetchSellerSubscribers } = require("../controllers/subscriber");
const checkAuth = require("../middlewares/checkAuth");

router.get("/seller", checkAuth, errorWrapper(fetchSellerSubscribers));
router.get("/service-provider", checkAuth, errorWrapper(fetchServiceProviderSubscribers));

module.exports = router;