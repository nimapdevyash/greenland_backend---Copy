const router = require('express').Router(); 
const { errorWrapper } = require('../../utils/commonFunctions'); 
const checkAuth = require('../middlewares/checkAuth'); 
const checkPermission = require('../middlewares/checkPermission'); 
const {addAmenitiesValidation,updateAmenitiesValidation} = require("../validators/amenities")
const { validate } = require("../middlewares/validator");
const { idValidation, nameValidation } = require("../validators/commonValidators");
const {
  addAmmenities,
  fetchAmenityById,
  fetchAmenityByName,
  listAmmenities,
  remvoeAmmenityById,
  updateAmenityById,
} = require("../controllers/amenities");

router.post('/', checkAuth, checkPermission, validate(addAmenitiesValidation), errorWrapper(addAmmenities));
router.get('/', checkAuth, checkPermission, errorWrapper(listAmmenities)); 
router.get('/:id', checkAuth, checkPermission, validate(idValidation), errorWrapper(fetchAmenityById)); 
router.get('/name/:name', checkAuth, checkPermission, validate(nameValidation), errorWrapper(fetchAmenityByName)); 
router.put('/:id', checkAuth, checkPermission, validate(updateAmenitiesValidation), errorWrapper(updateAmenityById)); 
router.delete('/:id', checkAuth, checkPermission, validate(idValidation), errorWrapper(remvoeAmmenityById)); 

module.exports = router; 