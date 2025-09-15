const router = require("express").Router();
const { errorWrapper } = require('../../utils/commonFunctions');
const { validate } = require("../middlewares/validator");
const {
  addReportValidation,
  updateReportValidation,
} = require("../validators/report");
const {idValidation} = require("../validators/commonValidators")
const checkAuth = require('../middlewares/checkAuth');
const checkPermission = require('../middlewares/checkPermission');
const {
  addReport,
  deleteReportById,
  getReportById,
  listReports,
  updateReport,
} = require("../controllers/report");

router.post('/', checkAuth,/* checkPermission,*/ validate(addReportValidation), errorWrapper(addReport));

router.put('/:id', checkAuth, /* checkPermission,*/ validate(updateReportValidation), errorWrapper(updateReport));

router.delete('/:id', checkAuth, /* checkPermission,*/ validate(idValidation), errorWrapper(deleteReportById));

router.get('/',checkAuth,  /* checkPermission,*/ errorWrapper(listReports));
router.get('/:id', checkAuth, /* checkPermission,*/ errorWrapper(getReportById));


module.exports = router;