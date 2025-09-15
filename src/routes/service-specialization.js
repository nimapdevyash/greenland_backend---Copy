/* eslint-disable max-len */
const router = require("express").Router();
const { errorWrapper } = require("../../utils/commonFunctions");
const { validate } = require("../middlewares/validator");
const checkAuth = require("../middlewares/checkAuth");
const {
  fetchServiceSpecialization,
  fetchServiceSpecializationById,
  createServiceSpecialization,
  modifyServiceSpecializationById,
  removeServiceSpecializationById,
  fetchServiceSpecializationByServiceId,
} = require("../controllers/serviceSpecilization");
const {
  addServiceSpecializationValidation,
  updateServiceSpecializationValidation,
} = require("../validators/serviceSpecialization");

router.get("/", errorWrapper(fetchServiceSpecialization));
router.post(
  "/",
  checkAuth,
  validate(addServiceSpecializationValidation),
  errorWrapper(createServiceSpecialization)
);
router.get("/:id", errorWrapper(fetchServiceSpecializationById));
router.put(
  "/:id",
  checkAuth,
  validate(updateServiceSpecializationValidation),
  errorWrapper(modifyServiceSpecializationById)
);
router.delete("/:id", errorWrapper(removeServiceSpecializationById));
router.get("/:id/service", errorWrapper(fetchServiceSpecializationByServiceId));

module.exports = router;
