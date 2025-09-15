const axios = require("axios");

const handleSuccess = require("../../utils/successHandler");
const commonFunctions = require("../../utils/commonFunctions");
const db = require("../models");
const { InternalServerError, NoDataFoundError } = require('../../utils/customError');
const {getAddressDetails, setAddressDetails, removeAddressDetails} = require('../../utils/cacheHandler')

exports.addAddress = async (addressData) => {
  const insertAddress = await commonFunctions.create(db.address, addressData);
  if(!insertAddress){
    throw new InternalServerError();
  };

  return handleSuccess('Address added successfully', insertAddress);
};

exports.retriveAddressList = async (query) => {
    let page = Number(query.page) || 1;
    let limit = Number(query.limit) || 10;
    const offset = (page - 1) * limit;
    const options = {};

    options.offset = offset;
    options.limit = limit;

    const addressRecords = await commonFunctions.findAll(db.address, options);
    if(addressRecords.length === 0){
        throw new NoDataFoundError("No addresses found");
    }

    return handleSuccess('Records fetched successfully', addressRecords);
};

exports.retriveAddressById = async (id) => {
    let addressRecord = await getAddressDetails(id)
    if (!addressRecord) {
        addressRecord = await commonFunctions.findByPk(db.address, id);
        setAddressDetails(id,addressRecord) //set in redis
    }
    if (!addressRecord) {
        throw new NoDataFoundError(`Address with id ${id} not found`);
    }

    return handleSuccess('Record fetched successfully', addressRecord);
};

exports.updateAddressById = async (id, updateBody) => {
    const addressRecord = await commonFunctions.update(db.address, { id }, updateBody);
    if(!addressRecord){
        throw new NoDataFoundError(`Address with id ${id} not found`);
    }
    removeAddressDetails(id) //remove from redis
    return handleSuccess('Record updated successfully');
};

exports.deleteAddressById = async (id) => {
    const addressRecord = await commonFunctions.destroy(db.address, { id });
    if(!addressRecord){
        throw new NoDataFoundError(`Address with id ${id} not found`);
    }
    removeAddressDetails(id)  //remove from redis
    return handleSuccess('Record deleted successfully');
};

exports.getAllStates = async () => {
    const country = "Denmark"
    let response = await commonFunctions.findAll(db.state)
    if (response && response.rows && response.rows.length) {
        return handleSuccess('Records fetched successfully', response);
    } else {
        response = await axios.post(
            "https://countriesnow.space/api/v0.1/countries/states",
            {
                country,
            },
            {
                headers: {
                    "Content-Type": "application/json",
                },
            }
        );
        const states = response.data.data.states.map(ele => ({ name: ele.name }))
        response = await commonFunctions.create(db.state, states, true)
        return handleSuccess('Records fetched successfully', response);
    }
};

exports.getAllCities = async (stateId) => {
    try {
        let response = await commonFunctions.findAll(db.city, { condition: { stateId } })
        if (response && response.rows && response.rows.length) {
            return handleSuccess('Records fetched successfully', response);
        } else {
            const state = await commonFunctions.findOne(db.state, { condition: { id: stateId } })
            if (state) {
                response = await axios.post(
                    "https://countriesnow.space/api/v0.1/countries/state/cities",
                    {
                        country: "Denmark",
                        state: state.name //"Capital Region of Denmark"
                    },
                    {
                        headers: {
                            "Content-Type": "application/json",
                        },
                    }
                );
            }
            const cities = response.data.data.map(ele => ({ name: ele, stateId: stateId }))
            response = await commonFunctions.create(db.city, cities, true)
            return handleSuccess('Records fetched successfully', response);
        }
    } catch (error) {
        throw new NoDataFoundError("No cities found");
    }
};