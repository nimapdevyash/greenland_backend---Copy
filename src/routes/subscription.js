/* eslint-disable max-len */
const router = require("express").Router();
const { errorWrapper } = require("../../utils/commonFunctions");
const { fetchMySubscription, fetchAllSubscription, createSubscription, fetchSubscriptionById, removeSubscriptionById, modifySubscriptionById } = require("../controllers/subscription");
const checkAuth = require("../middlewares/checkAuth");
const { validate } = require("../middlewares/validator");
const { addSubscriptionValidation, updateSubscriptionValidation } = require("../validators/subscription");

router.get("/my-subscription",checkAuth, errorWrapper(fetchMySubscription))
router.get("/", checkAuth, errorWrapper(fetchAllSubscription));
// router.post("/", checkAuth, validate(addSubscriptionValidation) ,errorWrapper(createSubscription));
router.put("/:id", checkAuth,validate(updateSubscriptionValidation) , errorWrapper(modifySubscriptionById));
router.delete("/:id", checkAuth, errorWrapper(removeSubscriptionById));
router.get("/:id", checkAuth, errorWrapper(fetchSubscriptionById));

module.exports = router;