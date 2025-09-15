const router = require("express").Router();
const { errorWrapper } = require('../../utils/commonFunctions');
const { validate } = require("../middlewares/validator");
const { addPropertyTypeValidation, updatePropertyTypeValidation } = require("../validators/propertyType");
const checkAuth = require('../middlewares/checkAuth');
const checkPermission = require('../middlewares/checkPermission');
const { 
    insertPropertyType, 
    fetchPropertyTypeList, 
    fetchPropertyTypeById,
    updatePropertyTypeById,
    deletePropertyTypeById
} = require('../controllers/propertyType');


router.post('/', checkAuth,/* checkPermission,*/ validate(addPropertyTypeValidation), errorWrapper(insertPropertyType));
router.get('/', /*checkAuth,  checkPermission,*/ errorWrapper(fetchPropertyTypeList));
router.get('/:id', /*checkAuth,   checkPermission,*/ errorWrapper(fetchPropertyTypeById));
router.put('/:id', checkAuth, /* checkPermission,*/ validate(updatePropertyTypeValidation), errorWrapper(updatePropertyTypeById));
router.delete('/:id', checkAuth, /* checkPermission,*/ errorWrapper(deletePropertyTypeById));

module.exports = router;