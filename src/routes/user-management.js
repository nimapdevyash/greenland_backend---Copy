/* eslint-disable max-len */
const router = require("express").Router();
const { errorWrapper } = require("../../utils/commonFunctions");
const { fetchBuyerCustomers, fetchSellerCustomers, fetchServiceProviderCustomers, ActiveOrSuspendCustomerAccount } = require("../controllers/userManagement");

const checkAuth = require("../middlewares/checkAuth");
const { validate } = require("../middlewares/validator");
const { customerAccountStatusChangeValidation } = require("../validators/userManagement");

router.get("/buyer", checkAuth, errorWrapper(fetchBuyerCustomers));
router.get("/seller", checkAuth, errorWrapper(fetchSellerCustomers));
router.get("/service-provider", checkAuth, errorWrapper(fetchServiceProviderCustomers));

router.patch("/:id", checkAuth, validate(customerAccountStatusChangeValidation), errorWrapper(ActiveOrSuspendCustomerAccount));

module.exports = router;