const moment = require('moment');
const db = require('../models');
const commonFunctions = require('../../utils/commonFunctions');
const { BadRequestError } = require('../../utils/customError');
const { Op } = require('sequelize');

module.exports = async (req, res, next) => {
    const result = await commonFunctions.findOne(db.property, { condition : { id: req.body.propertyId, type: 'rent' }});
    if(!result){
        return res.status(400).send(`No Property Associated with this ${id} or Property is not associated for rent`);
    };
    if(!result.duration){
        return res.status(400).send(`Property duration must be added while creating a rental entry`);
    };
    const isRented = await commonFunctions.findOne(db.rent, { condition: { propertyId: req.body.propertyId, endDate : { [Op.gte]: moment().toDate() }} });
    if(isRented){
        return res.status(400).send(`Property Already Rented and it will end on ${isRented.endDate}`);
    }
    req.body.startDate = moment().toDate();
    req.body.endDate = moment().add(result.duration,"months").toDate();
    req.body.renteeId = req.userData.id;
    next();
};