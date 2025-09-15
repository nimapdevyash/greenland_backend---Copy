const response = require("../../utils/response");
const { createTempOrder } = require("../services/tempOrder");

exports.insertIntoTempOrder = async(req, res) => {
    const result = await createTempOrder(req.body, req.userData.id);
    return response.created(res, result);
};