/* eslint-disable max-len */
const router = require("express").Router();
const { errorWrapper } = require("../../utils/commonFunctions");

const checkAuth = require("../middlewares/checkAuth");
const { fetchMyInterestedRentals, insertInterestedRentals, fetchRentals, fetchRentalStatusByPropertyId, modifyRentalInterestById, removeRentalInterestById } = require("../controllers/rent");

router.get("/my-rentals", checkAuth, errorWrapper(fetchMyInterestedRentals));
router.get("/", checkAuth, errorWrapper(fetchRentals));

router.post("/:id", checkAuth, errorWrapper(insertInterestedRentals)); //// -----> Property Id as Params
router.get("/:id", checkAuth, errorWrapper(fetchRentalStatusByPropertyId));
router.put("/:id", checkAuth, errorWrapper(modifyRentalInterestById)); ///// ------> Removed Validator as it is not working
router.delete("/:id", checkAuth, errorWrapper(removeRentalInterestById));

module.exports = router;
