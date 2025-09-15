const router = require("express").Router();
const { errorWrapper } = require('../../utils/commonFunctions');
const { validate } = require("../middlewares/validator");
const checkAuth = require('../middlewares/checkAuth');
const checkPermission = require('../middlewares/checkPermission');
const { generateUploadMiddleware } = require('../middlewares/fileUpload');
const { 
    addPropertyValidation, 
    updatePropertyValidation, 
    updatePropertyImageValidation, 
    updatePropertyListringStatusValidation,
    approveRejectPropertyValidation,
    reviewPropertyPurchaseRequestValidation,
    updateNegotiatedPriceValidation
} = require("../validators/property");
const {
    insertProperty,
    fetchPropertyById,
    updatePropertyById,
    deletePropertyById,
    updateImage,
    updateListingStatus,
    approveRejectProperty,
    fetchInterestedBuyers,
    reviewPropertyPurchaseRequest,
    fetchMyPropertyList,
    suspendProperty,
    updateNegotiatedPrice,
    fetchPropertyListForAdmin,
    fetchPropertyListForUsers,
    fetchPropertyByIdForUser,
    fetchPropertyByIdForAdmin,
    checkIfUserHasShownInterestInAProperty
} = require('../controllers/property');
const {idValidation, suspensionValidation} = require("../validators/commonValidators");
const { parseRequest } = require("../middlewares/parseRequest");


// amdin
router.get('/admin',checkAuth, parseRequest, errorWrapper(fetchPropertyListForAdmin));
router.get('/admin/:id', checkAuth , /** checkPermission, */  validate(idValidation),  errorWrapper(fetchPropertyByIdForAdmin));

// Customer
/*
* NOTE: JSON fields must be parsed *after* multer fileupload, 
* since multer populates req.body only after it has processed 
* multipart/form-data. Parsing too early will result in missing data.
*/

router.post(
  "/",
  checkAuth,
  generateUploadMiddleware([
    { name: "propertyDocuments", maxCount: 10 },
    { name: "propertyMedia", maxCount: 10 },
  ]),
  parseRequest,
  validate(addPropertyValidation),
  errorWrapper(insertProperty)
);

router.get('/', parseRequest, errorWrapper(fetchPropertyListForUsers));
router.get('/my-property', checkAuth, errorWrapper(fetchMyPropertyList))
router.get('/interested', checkAuth, errorWrapper(fetchInterestedBuyers));
router.get('/interest/:id', checkAuth,  validate(idValidation),  errorWrapper(checkIfUserHasShownInterestInAProperty));
router.get('/:id',  validate(idValidation),  errorWrapper(fetchPropertyByIdForUser));

router.put('/:id', checkAuth,  validate(updatePropertyValidation), errorWrapper(updatePropertyById));
router.put('/listing/status/:id', checkAuth,  validate(updatePropertyListringStatusValidation), errorWrapper(updateListingStatus));
router.put('/image/:id', checkAuth,  generateUploadMiddleware() , parseRequest , validate(updatePropertyImageValidation), errorWrapper(updateImage));
router.put('/review/:id', checkAuth,  validate(approveRejectPropertyValidation), errorWrapper(approveRejectProperty));
router.put('/purchase/review/:id', checkAuth, validate(reviewPropertyPurchaseRequestValidation),  errorWrapper(reviewPropertyPurchaseRequest));

router.delete('/:id', checkAuth, validate(idValidation),  errorWrapper(deletePropertyById));

router.patch("/suspend/:id", checkAuth , /*checkPermission,*/ validate(suspensionValidation), errorWrapper(suspendProperty));
router.patch('/negotiation/:id', checkAuth,  validate(updateNegotiatedPriceValidation), errorWrapper(updateNegotiatedPrice));

module.exports = router;