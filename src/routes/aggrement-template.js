const router = require("express").Router();
const { errorWrapper } = require('../../utils/commonFunctions');
const { validate } = require("../middlewares/validator");
const checkAuth = require('../middlewares/checkAuth');
const checkPermission = require('../middlewares/checkPermission');
const {
  addTemplate,
  getTemplateById,
  getTemplateByName,
  listTemplates,
  removeTemplateById,
  updateTemplateById,
} = require("../controllers/aggrementTemplates");
const { createAggrementTemplateValidation, updatAggrementTemplateValidation } = require("../validators/aggrementTemplate");
const { idValidation, nameValidation } = require("../validators/commonValidators");


router.post('/', checkAuth,/* checkPermission,*/ validate(createAggrementTemplateValidation), errorWrapper(addTemplate));
router.get('/', checkAuth, /* checkPermission,*/ errorWrapper(listTemplates));
router.get('/:id', checkAuth, /* checkPermission,*/ validate(idValidation), errorWrapper(getTemplateById));
router.get('/name/:name', checkAuth, /* checkPermission,*/ validate(nameValidation), errorWrapper(getTemplateByName));
router.put('/:id', checkAuth, /* checkPermission,*/ validate(updatAggrementTemplateValidation), errorWrapper(updateTemplateById));
router.delete('/:id', checkAuth, /* checkPermission,*/ validate(idValidation), errorWrapper(removeTemplateById));

module.exports = router;