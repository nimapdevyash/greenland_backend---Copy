const response = require("../../utils/response");
const {
    addAddress,
    retriveAddressList,
    retriveAddressById,
    updateAddressById,
    deleteAddressById,
    getAllStates,
    getAllCities
} = require("../services/address");

exports.insertAddress = async (req, res) => {
    const result = await addAddress(req.body);
    return response.created(res, result);
};

exports.fetchAddressList = async (req, res) => {
    const result = await retriveAddressList(req.query);
    return response.created(res, result);
};

exports.fetchAddressById = async (req, res) => {
    const id = req.params.id;
    const result = await retriveAddressById(id);
    return response.created(res, result);
};

exports.updateAddressById = async (req, res) => {
    const id = req.params.id;
    const updateBody = req.body;
    const result = await updateAddressById(id, updateBody);
    return response.created(res, result);
};

exports.deleteAddressById = async (req, res) => {
    const id = req.params.id;
    const result = await deleteAddressById(id);
    return response.created(res, result);
};

exports.getAllStateByCountry = async (req, res) => {
    const result = await getAllStates();
    return response.ok(res, result);
};

exports.getAllCities = async (req, res) => {
    const id = req.params.id
    const result = await getAllCities(id);
    return response.ok(res, result);
};