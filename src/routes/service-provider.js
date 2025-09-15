/* eslint-disable max-len */
const router = require("express").Router();
const { errorWrapper } = require('../../utils/commonFunctions');
const {
  addServiceProvider,
  getServiceProviderById,
  listServiceProviders,
  removeServiceProvider,
  updateServiceProvider,
  modifyServiceProviderMedia,
  fetchServiceInterest,
  modifyServiceInterest,
  fetchServiceInterestById,
  markCompleteServiceInterest,
  fetchMyservices,
  fetchServiceInterestByServiceId,
  modifyServiceProviderApprovalStatus,
  suspendServiceProvider,
} = require("../controllers/serviceProvider");
const { validate } = require("../middlewares/validator");
const {addServiceProviderValidation , updateServiceProviderValidation, updateServiceProviderInterestValidation, modifyApprovalStatusServiceProvider} = require("../validators/serviceProvider");
const { generateUploadMiddleware} = require("../middlewares/fileUpload");
const checkPermission = require("../middlewares/checkPermission");
const checkAuth = require("../middlewares/checkAuth");
const { idValidation, suspensionValidation } = require("../validators/commonValidators");
const { parseRequest } = require("../middlewares/parseRequest");

router.post(
  "/",
  checkAuth,
  /* checkPermission, */
  generateUploadMiddleware([
    { name: "documentVerification", maxCount: 10 },
    { name: "media", maxCount: 10 },
  ]),
  validate(addServiceProviderValidation),
  errorWrapper(addServiceProvider)
);

router.get('/',/* checkAuth,   checkPermission, */ errorWrapper(listServiceProviders));
router.get('/me', checkAuth, /* checkPermission, */ errorWrapper(fetchMyservices));
router.get('/interest', checkAuth, errorWrapper(fetchServiceInterest));
router.get('/interest/:id', checkAuth, errorWrapper(fetchServiceInterestById));
router.get('/interest/:id/complete', checkAuth, errorWrapper(markCompleteServiceInterest));
router.get('/:id',/*checkAuth,  checkPermission, */ validate(idValidation), errorWrapper(getServiceProviderById));
router.get('/:id/service-interest', checkAuth, errorWrapper(fetchServiceInterestByServiceId));

router.put('/interest/:id', checkAuth, validate(updateServiceProviderInterestValidation), errorWrapper(modifyServiceInterest));
router.put('/review/:id', checkAuth, validate(modifyApprovalStatusServiceProvider), errorWrapper(modifyServiceProviderApprovalStatus));
router.put('/:id', checkAuth,/* checkPermission, */ validate(updateServiceProviderValidation), errorWrapper(updateServiceProvider));
router.put(
  "/:id/modify-media",
  checkAuth,
  /** checkPermission, */
  generateUploadMiddleware([
    { name: "documentVerification", maxCount: 10 },
    { name: "media", maxCount: 10 },
  ]),
  parseRequest,
  errorWrapper(modifyServiceProviderMedia)
);

router.delete('/:id', checkAuth,/* checkPermission, */ validate(idValidation), errorWrapper(removeServiceProvider));

router.patch("/suspend/:id", checkAuth , /*checkPermission,*/ validate(suspensionValidation), errorWrapper(suspendServiceProvider));

module.exports = router;
