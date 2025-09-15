const moment = require("moment");

module.exports = async(req, res, next) => {
    if(!req.query.date){
        return res.status(400).send("Date is required");
    };
    if(!moment(req.query.date, "YYYY-MM-DD", true).isValid()){
        return res.status(400).send("The date should be in YYYY-MM-DD format only");
    };
    next();
};