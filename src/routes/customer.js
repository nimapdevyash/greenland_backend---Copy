/* eslint-disable max-len */
const router = require("express").Router();
const { errorWrapper } = require('../../utils/commonFunctions');
const { createUser, registerUser, updateUser, listUsers, getUserById, removeUser, updateCustomer, fetchCustomerDetail } = require("../controllers/customer");
const checkAuth = require('../middlewares/checkAuth'); 
const { validate } = require("../middlewares/validator");
const { createUserValidation, updateUserValidation, registerValidation, updateCustomerValidation } = require("../validators/user");


router.post('/', validate( createUserValidation), errorWrapper(createUser));
router.put('/', checkAuth,validate(updateCustomerValidation), errorWrapper(updateCustomer))
router.post('/register', validate(registerValidation), errorWrapper(registerUser));
router.get('/detail', checkAuth,  errorWrapper(fetchCustomerDetail));
router.put('/:id', checkAuth, validate( updateUserValidation), errorWrapper(updateUser));
router.get('/', checkAuth, errorWrapper(listUsers));
router.get('/:id', checkAuth, errorWrapper(getUserById));
router.delete('/:id', checkAuth, errorWrapper(removeUser));

module.exports = router;