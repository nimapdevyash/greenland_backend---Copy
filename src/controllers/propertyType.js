const response = require("../../utils/response");
const {
    addTypeProperty,
    retrivePropertyType,
    retrivePropertyTypeById,
    updatePropertyTypeById,
    deletePropertyTypeById
} = require("../services/propertyType");

exports.insertPropertyType = async (req, res) => {
    const result = await addTypeProperty(req.body);
    return response.created(res, result);
};

exports.fetchPropertyTypeList = async (req, res) => {
    const result = await retrivePropertyType(req.query);
    return response.created(res, result);
};

exports.fetchPropertyTypeById = async (req, res) => {
    const result = await retrivePropertyTypeById(req.params);
    return response.created(res, result);
};

exports.updatePropertyTypeById = async (req, res) => {
    const id = req.params.id;
    const updateBody = req.body;
    const result = await updatePropertyTypeById(id, updateBody);
    return response.created(res, result);
};

exports.deletePropertyTypeById = async (req, res) => {
    const id = req.params.id;
    const result = await deletePropertyTypeById(id);
    return response.created(res, result);
};
