// const { capturePayment } = require("../../paypal");

const response = require('../../utils/response');
const { verifyPaymentAndUpdateStatus, initiatePaymentIntent, changeCancelOrderStatusThroughApi,closeTempOrderStatus } = require("../services/payment.js");

// exports.successPayment = async (req, res)=> {
//     await capturePayment(req.query.token);
//     return res.status(200).send("Subscription Done")
// };

// exports.cancelPayment = async (req, res)=> {
//     return res.status(200).send("Cancel");
// };



exports.initiatePaymentIntent = async (req,res) => {
    const buyerId = req.userData.id;
    const orderId = req.body.tempOrderId;
    const result = await initiatePaymentIntent(orderId, buyerId);
    return response.ok(res,result);
}

exports.verifyPaymentAndUpdateStatus = async (req,res) => {
    const result = await verifyPaymentAndUpdateStatus(req,res);
    return response.ok(res,{receive : true}); 
}

exports.changeCancelOrderStatusThroughApi = async (req,res) => {
    const { remarks } = req.body;
    const id = req.params.id;
    const customerId = req.userData.id; 
    const result = await changeCancelOrderStatusThroughApi(id,customerId,remarks);
    return response.ok(res,result);
}

exports.closeTempOrderStatus = async (req,res) => {
    const {remarks} = req.body;
    const id = req.params.id;
    const customerId = req.userData.id;
    const result = await closeTempOrderStatus(id,customerId,remarks);
    return response.ok(res,result);
}