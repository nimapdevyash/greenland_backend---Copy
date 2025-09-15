/* eslint-disable max-len */
const router = require("express").Router();
const { errorWrapper } = require("../../utils/commonFunctions");
const { validate } = require("../middlewares/validator");
const checkAuth = require("../middlewares/checkAuth");
const {
  listServices,
  addService,
  removeServiceById,
  updateServiceById,
} = require("../controllers/service");
const {
  addServiceValidation,
  serviceIDValidation,
  updateServiceValidation,
} = require("../validators/service");

router.get("/", errorWrapper(listServices));
router.post("/", checkAuth, validate(addServiceValidation), errorWrapper(addService));
router.put("/:id", validate(updateServiceValidation), errorWrapper(updateServiceById));
router.delete( "/:serviceId", validate(serviceIDValidation), errorWrapper(removeServiceById));

module.exports = router;
