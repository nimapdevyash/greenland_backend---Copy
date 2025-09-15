const router = require('express').Router(); 
const { errorWrapper } = require('../../utils/commonFunctions'); 
const checkAuth = require('../middlewares/checkAuth'); 
const { validate } = require("../middlewares/validator");
const { idValidation } = require("../validators/commonValidators");
const { addAdvisorDetails, updateAdvisorDetails } = require('../validators/advisorDetail');
const { insertAdvisorDetail, fetchAdvisorDetail, fetchAdvisorDetailById, modifyAdvisorDetail, removeAdvisorDetailById, fetchMyAdvisorDetail } = require('../controllers/advisorDetail');

router.post('/', checkAuth, validate(addAdvisorDetails), errorWrapper(insertAdvisorDetail));
router.get('/', checkAuth,  errorWrapper(fetchAdvisorDetail)); 
router.get('/my', checkAuth,  errorWrapper(fetchMyAdvisorDetail));
router.get('/:id', checkAuth, validate(idValidation), errorWrapper(fetchAdvisorDetailById)); 
router.put('/:id', checkAuth,  validate(updateAdvisorDetails), errorWrapper(modifyAdvisorDetail)); 
router.delete('/:id', checkAuth, validate(idValidation), errorWrapper(removeAdvisorDetailById)); 

module.exports = router; 