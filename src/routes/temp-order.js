/* eslint-disable max-len */
const router = require("express").Router();
const { errorWrapper } = require("../../utils/commonFunctions");
const { insertIntoTempOrder } = require("../controllers/tempOrder");

const checkAuth = require("../middlewares/checkAuth");
const { validate } = require("../middlewares/validator");
const { addTempOrderValidation } = require("../validators/tempOrder");

router.post("/", checkAuth, validate(addTempOrderValidation), errorWrapper(insertIntoTempOrder));


module.exports = router;
