/* eslint-disable max-len */
const router = require("express").Router();
const { errorWrapper } = require("../../utils/commonFunctions");

const checkAuth = require("../middlewares/checkAuth");
const { fetchMyInterestedProperties, fetchInterestedProperties, insertPropertyInterest, fetchInterestedPropertiesById, modifyPropertyInterest, removePropertyInterest, sellProspectDownload, fetchMyInterestedServices, insertServiceInterest } = require("../controllers/buyer");
const { addPropertyInterest, updatePropertyIntereset } = require("../validators/buyer");
const { validate } = require("../middlewares/validator");

router.get("/my-properties", checkAuth, errorWrapper(fetchMyInterestedProperties));
router.get("/my-services", checkAuth, errorWrapper(fetchMyInterestedServices));
router.get("/", checkAuth, errorWrapper(fetchInterestedProperties));
router.post("/sell-prospect-download", checkAuth, errorWrapper(sellProspectDownload));

router.post("/:id", checkAuth,validate(addPropertyInterest) ,errorWrapper(insertPropertyInterest)); //// -----> Property Id as Params
router.get("/:id", checkAuth, errorWrapper(fetchInterestedPropertiesById));
router.put("/:id", checkAuth, validate(updatePropertyIntereset),errorWrapper(modifyPropertyInterest)); ///// ------> Removed Validator as it is not working
router.delete("/:id", checkAuth, errorWrapper(removePropertyInterest));

router.post("/:id/service", checkAuth, errorWrapper(insertServiceInterest));
module.exports = router;