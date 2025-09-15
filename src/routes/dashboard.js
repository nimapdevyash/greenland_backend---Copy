/* eslint-disable max-len */
const router = require("express").Router();
const { errorWrapper } = require("../../utils/commonFunctions");
const { fetchTotalUsers, fetchTotalServices, fetchTotalProperties, fetchTotalSubscribedUsers, fetchTotalRevenue, fetchSalesOverview, fetchTopSellers, fetchMostUsedServices } = require("../controllers/dashboard");

const checkAuth = require("../middlewares/checkAuth");
const validateDate = require("../middlewares/validateDate");

router.get("/total-customer" ,validateDate, checkAuth, errorWrapper(fetchTotalUsers));
router.get("/total-service", validateDate, checkAuth, errorWrapper(fetchTotalServices));
router.get("/total-property", validateDate, checkAuth, errorWrapper(fetchTotalProperties));
router.get("/subscribed-customer", validateDate, checkAuth, errorWrapper(fetchTotalSubscribedUsers));
router.get("/total-revenue", validateDate, checkAuth, errorWrapper(fetchTotalRevenue));
router.get("/sale-overview", validateDate, checkAuth, errorWrapper(fetchSalesOverview));
router.get("/top-seller", validateDate, checkAuth, errorWrapper(fetchTopSellers));
router.get("/top-service", validateDate, checkAuth, errorWrapper(fetchMostUsedServices));


module.exports = router;
