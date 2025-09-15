const router = require("express").Router();
const { errorWrapper } = require('../../utils/commonFunctions');
const { validate } = require("../middlewares/validator");
const { addAddressValidation, updateAddressValidation } = require("../validators/address");
const checkAuth = require('../middlewares/checkAuth');
const checkPermission = require('../middlewares/checkPermission');
const { 
    insertAddress, 
    fetchAddressList, 
    fetchAddressById,
    updateAddressById,
    deleteAddressById,
    getAllStateByCountry,
    getAllCities
} = require('../controllers/address');

router.get('/state',errorWrapper(getAllStateByCountry))
router.get('/city/:id',errorWrapper(getAllCities))

router.post('/',/* checkPermission,*/ validate(addAddressValidation), errorWrapper(insertAddress));
router.get('/',  /* checkPermission,*/ errorWrapper(fetchAddressList));
router.get('/:id',  /* checkPermission,*/ errorWrapper(fetchAddressById));
router.put('/:id', checkAuth, /* checkPermission,*/ validate(updateAddressValidation), errorWrapper(updateAddressById));
router.delete('/:id', checkAuth, /* checkPermission,*/ errorWrapper(deleteAddressById));

module.exports = router;