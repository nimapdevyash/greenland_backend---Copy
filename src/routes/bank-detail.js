const router = require('express').Router(); 
const { errorWrapper } = require('../../utils/commonFunctions'); 
const checkAuth = require('../middlewares/checkAuth'); 
const { validate } = require("../middlewares/validator");
const { addBankDetails, updateBankDetails } = require('../validators/bankDetail');
const { insertBankDetail, fetchBankDetail, fetchBankDetailById, modifyBankDetail, removeBankDetailById, fetchMyBankDetail } = require('../controllers/bankDetail');
const { idValidation } = require('../validators/commonValidators');

router.post('/', checkAuth, validate(addBankDetails), errorWrapper(insertBankDetail));
router.get('/', checkAuth,  errorWrapper(fetchBankDetail)); 
router.get('/my', checkAuth,  errorWrapper(fetchMyBankDetail));
router.get('/:id', checkAuth, validate(idValidation), errorWrapper(fetchBankDetailById)); 
router.put('/:id', checkAuth,  validate(updateBankDetails), errorWrapper(modifyBankDetail)); 
router.delete('/:id', checkAuth, validate(idValidation), errorWrapper(removeBankDetailById)); 

module.exports = router; 