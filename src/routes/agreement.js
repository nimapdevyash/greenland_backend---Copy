/* eslint-disable max-len */
const router = require("express").Router();
const { errorWrapper } = require("../../utils/commonFunctions");
const { createAgreement, fetchAgreement, modifyAgreementById, removeAgreementById, fetchAgreementById } = require("../controllers/agreement");

const checkAuth = require("../middlewares/checkAuth");
const { validate } = require("../middlewares/validator");
const { updateAgreementValidation } = require("../validators/agreement");

router.get("/", checkAuth, errorWrapper(fetchAgreement));
router.post("/:id", checkAuth, errorWrapper(createAgreement));
router.put("/:id",checkAuth, validate(updateAgreementValidation), errorWrapper(modifyAgreementById));
router.delete("/:id", checkAuth, errorWrapper(removeAgreementById));
router.get("/:id", checkAuth, errorWrapper(fetchAgreementById));

module.exports = router;
