const router = require("express").Router();
const { errorWrapper } = require('../../utils/commonFunctions');
const { validate } = require("../middlewares/validator");
const checkAuth = require('../middlewares/checkAuth');
const checkPermission = require('../middlewares/checkPermission');
const {
  addAppSetting,
  getAppSettingByName,
  getAppsettingById,
  listAppSettings,
  removeSettingById,
  updateAppSettingById,
} = require("../controllers/appSetting");
const { createAppSettingsValidation, updateAppSettingsValidation } = require("../validators/appSettings");
const { idValidation, nameValidation } = require("../validators/commonValidators");


router.post('/', checkAuth,/* checkPermission,*/ validate(createAppSettingsValidation), errorWrapper(addAppSetting));
router.get('/', checkAuth, /* checkPermission,*/ errorWrapper(listAppSettings));
router.get('/:id', checkAuth, /* checkPermission,*/ validate(idValidation), errorWrapper(getAppsettingById));
router.get('/name/:name', checkAuth, /* checkPermission,*/ validate(nameValidation), errorWrapper(getAppSettingByName));
router.put('/:id', checkAuth, /* checkPermission,*/ validate(updateAppSettingsValidation), errorWrapper(updateAppSettingById));
router.delete('/:id', checkAuth, /* checkPermission,*/ validate(idValidation), errorWrapper(removeSettingById));

module.exports = router;