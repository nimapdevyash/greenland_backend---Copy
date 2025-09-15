const router = require('express').Router(); 
const { errorWrapper } = require('../../utils/commonFunctions'); 
const {  } = require('../controllers/language'); 
const checkAuth = require('../middlewares/checkAuth'); 
const checkPermission = require('../middlewares/checkPermission'); 
const {addLanguage , updateLanguage} = require("../validators/language")
const { validate } = require("../middlewares/validator");
const { idValidation } = require('../validators/commonValidators');
const {
    insertLanguage,
    retrieveLanguage,
    retrieveLanguageById,
    modifyLanguage,
    removeLanguage
} = require('../controllers/language');

router.post('/',  validate(addLanguage), errorWrapper(insertLanguage));
router.get('/', errorWrapper(retrieveLanguage)); 
router.get('/:id',validate(idValidation), errorWrapper(retrieveLanguageById)); 
router.put('/:id',  validate(updateLanguage), errorWrapper(modifyLanguage)); 
router.delete('/:id',  validate(idValidation), errorWrapper(removeLanguage)); 

module.exports = router; 