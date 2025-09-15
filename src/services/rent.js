const db = require('../models'); 
const commonFunctions = require('../../utils/commonFunctions');
const handleSuccess = require('../../utils/successHandler');
const { NoDataFoundError, BadRequestError, InternalServerError } = require('../../utils/customError');
const { property_listing_type_enums } = require('../../utils/enums')

exports.fetchRentals = async (query) => {
    const { page, offset, limit } = commonFunctions.getPagination({ page: query.page, limit: query.limit});
    const result = await commonFunctions.findAll(db.propertyPurchaseRequest, {
        condition: {
            type:'rental',
        },
        include: [
            {
                model: db.property,
                as: 'property',
            },
            {
                model: db.customer,
                as: 'buyer'
            },
            {
                model: db.customer,
                as: 'seller'
            },
            {
                model: db.fileUpload,
                as:'bankProspectResponse'
            }
        ],
        limit,
        offset
    });
    if(result.count === 0){
        throw new NoDataFoundError('No Rentals Found');
    }
    return handleSuccess('All Rentals Fetched Successfully', commonFunctions.paginatedResponse({ page, limit, totalCount:result.count, responses:result.rows }));
};

exports.fetchRentalStatusByPropertyId = async (id) => {
    const result = await commonFunctions.findOne(db.property, {
        condition: {
            id, listingType: property_listing_type_enums.rent,
        },
        include: [
           {
            model: db.propertyPurchaseRequest,
            as: "propertyPurchaseRequests",
            required:true,
            include: [
                {
                    model: db.customer,
                    as: 'buyer'
                },
                 {
                    model: db.customer,
                    as: 'seller'
                },
                {
                    model: db.fileUpload,
                    as:'bankProspectResponse'
                },
            ]
           }
        ],
    });
    if(!result){
        throw new BadRequestError(`No Rental found for this ${id}`);
    };
    return handleSuccess('Rental Fetched Successfully', result);
};

exports.fetchMyInterestedRentals = async (renteeId, query) => {
    const { page, offset, limit } = commonFunctions.getPagination({ page: query.page, limit: query.limit });
    const result = await commonFunctions.findAll(db.property, {
        condition: {
            ownerId: renteeId,
            listingType: property_listing_type_enums.rent,
        },
        include: [
        {
            model: db.propertyPurchaseRequest,
            as: "propertyPurchaseRequests",
            required: true,
        }
    ],
    limit,
    offset
    })
    if(result.count === 0){
        throw new NoDataFoundError('No My Rentals Found');
    };
    return handleSuccess('My Rentals Fetched Successfully', commonFunctions.paginatedResponse({ page, limit, totalCount: result.count, responses: result.rows }));
};

exports.insertInterestedRentals = async(id, userId, data) => {
    const checkIfSameOwner = await commonFunctions.findOne(db.property, { condition: { id, listingType: property_listing_type_enums.rent }});
    if(!checkIfSameOwner){
        throw new BadRequestError("No Property Exist");
    }
    if(checkIfSameOwner.ownerId === userId){
        throw new BadRequestError("Same user cannot share the interested for the rental purchase");
    };
    const checkIfInterestExistAlready = await commonFunctions.findOne(db.propertyPurchaseRequest, { condition: { propertyId: id, buyerId: userId, sellerId: checkIfSameOwner.ownerId } });
    if(checkIfInterestExistAlready){
        throw new BadRequestError("User Has Already Shown the interest to this property");
    }
    const body = { propertyId: id, buyerId: userId, type: 'rental',sellerId: checkIfSameOwner.ownerId, visitDate: data.visitDate, contactMessage: data.contactMessage };
    const result = await commonFunctions.create(db.propertyPurchaseRequest, body);
    if(!result){
        throw new InternalServerError();
    }
    return handleSuccess('Insert Interested Rental Successfully', result);
};

exports.removeRentalInterestById = async (id) => {
    const result = await commonFunctions.destroy(db.propertyPurchaseRequest, { id });
    if(!result){
        throw new InternalServerError();
    }
    return handleSuccess('Remove Rental Interest Successfully');
};

exports.modifyRentalInterestById = async (id, body, userId) => {
    body.actionBy = userId;
    const result = await commonFunctions.update(db.propertyPurchaseRequest, { id },  body , { returning: true });
    if(result[0] !== 1){
        throw new InternalServerError();
    }
    return handleSuccess('Modify Rental Request Successfully', result);
};