/* eslint-disable max-len */
const router = require("express").Router();
const { errorWrapper } = require("../../utils/commonFunctions");
const { fetchSubscriptionPlan, createSubscriptionPlan, fetchSubscriptionPlanById, modifySubscriptionPlanById, removeSubscriptionPlanById, getSubscriptionPlanHistoryById } = require("../controllers/subscriptionPlan");

const checkAuth = require("../middlewares/checkAuth");
const { validate } = require("../middlewares/validator");
const { addSubscriptionPlanValidation, updateSubscriptionPlanValidation } = require("../validators/subscriptionPlan");


router.post("/", checkAuth,validate(addSubscriptionPlanValidation), errorWrapper(createSubscriptionPlan));

router.get("/", checkAuth, errorWrapper(fetchSubscriptionPlan));
router.get("/:id", checkAuth, errorWrapper(fetchSubscriptionPlanById));
router.get("/history/:id", checkAuth, errorWrapper(getSubscriptionPlanHistoryById));

router.put("/:id", checkAuth, validate(updateSubscriptionPlanValidation),errorWrapper(modifySubscriptionPlanById));

router.delete("/:id", checkAuth, errorWrapper(removeSubscriptionPlanById));

module.exports = router;
