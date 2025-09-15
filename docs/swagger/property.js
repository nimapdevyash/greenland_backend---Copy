/**
 * @swagger
 * /property:
 *   get:
 *     tags:
 *       - Property
 *     summary: Get all properties
 *     description: |
 *       Returns a list of properties filtered by optional parameters:
 *       - **furnishing**: Filter by furnished type
 *       - **rentStart** and **rentEnd**: Filter by monthly rent range
 *       - **location**: Filter by city ID
 *       - **type**: Filter by property type ID
 *       - **page** and **limit**: For pagination
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: furnishing
 *         type: string
 *         enum: [furnished, semi-furnished, na]
 *         description: Furnishing type of the property
 *       - in: query
 *         name: rentStart
 *         type: number
 *         description: Minimum monthly rent
 *       - in: query
 *         name: rentEnd
 *         type: number
 *         description: Maximum monthly rent
 *       - in: query
 *         name: priceStart
 *         type: number
 *         description: Minimum monthly price
 *       - in: query
 *         name: priceEnd
 *         type: number
 *         description: Maximum monthly price
 *       - in: query
 *         name: finalPriceStart
 *         type: number
 *         description: Minimum monthly finalPrice
 *       - in: query
 *         name: finalPriceEnd
 *         type: number
 *         description: Maximum monthly finalPrice
 *       - in: query
 *         name: location
 *         type: integer
 *         description: City ID to filter properties
 *       - in: query
 *         name: type
 *         type: integer
 *         description: Property type ID
 *       - in: query
 *         name: page
 *         type: integer
 *         description: Page number
 *       - in: query
 *         name: limit
 *         type: integer
 *         description: Number of records per page
 *     responses:
 *       200:
 *         description: List of filtered properties
 *         schema:
 *           type: object
 *           properties:
 *             statusCode:
 *               type: integer
 *             success:
 *               type: boolean
 *             data:
 *               type: array
 *               items:
 *                 $ref: '#/definitions/Property'
 *       401:
 *         description: Unauthorized
 */


/**
 * @swagger
 * /property/{id}:
 *   get:
 *     tags:
 *       - Property
 *     summary: Get property by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Property fetched successfully
 *       404:
 *         description: Property not found
 */

/**
 * @swagger
 * /property:
 *   post:
 *     tags:
 *       - Property
 *     summary: Add a new property
 *     description: Creates a new property listing.
 *     security:
 *       - bearerAuth: []
 *     consumes:
 *       - application/json
 *     parameters:
 *       - in: body
 *         name: body
 *         required: true
 *         description: Property details to create
 *         schema:
 *           type: object
 *           required:
 *             - name
 *             - description
 *             - typeId
 *             - addressId
 *             - carpetArea
 *             - age
 *             - maintenancePrice
 *             - price
 *             - amenities
 *             - type
 *           properties:
 *             name:
 *               type: string
 *               example: "2BHK Apartment in HSR"
 *             description:
 *               type: string
 *               example: "Spacious 2BHK in prime area"
 *             typeId:
 *               type: integer
 *               example: 1
 *             addressId:
 *               type: integer
 *               example: 101
 *             carpetArea:
 *               type: number
 *               example: 850
 *             age:
 *               type: string
 *               format: date
 *               example: "2018-04-10"
 *             maintenancePrice:
 *               type: number
 *               example: 1500
 *             price:
 *               type: number
 *               example: 5500000
 *             finalPrice:
 *               type: number
 *               example: 5500000
 *             tax:
 *               type: number
 *               example: 5500000
 *             amenities:
 *               type: array
 *               items:
 *                 type: string
 *               example: ["Lift", "Parking", "Gym"]
 *             furnishedType:
 *               type: string
 *               enum: [fully-furnished, semi-furnished, na]
 *               example: "semi-furnished"
 *             type:
 *               type: string
 *               enum: [sell, rent]
 *               example: "sell"
 *             condition:
 *               type: string
 *               example: "sell"
 *             remarks:
 *               type: string
 *               example: "sell"
 *             availability:
 *               type: string
 *               format: date
 *               example: "2025-09-01"
 *             rentPerMonth:
 *               type: number
 *               example: 25000
 *             deposit:
 *               type: number
 *               example: 100000
 *             duration:
 *               type: number
 *               example: 11
 *     responses:
 *       201:
 *         description: Property created successfully
 *         schema:
 *           type: object
 *           properties:
 *             statusCode:
 *               type: integer
 *               example: 201
 *             success:
 *               type: boolean
 *               example: true
 *             message:
 *               type: string
 *               example: "Property Created Successfully"
 *             data:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 1
 *       400:
 *         description: Validation error
 */


/**
 * @swagger
 * /property/{id}:
 *   put:
 *     tags:
 *       - Property
 *     summary: Update property by ID
 *     description: Updates property details by ID.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         type: integer
 *         example: 1
 *       - in: body
 *         name: body
 *         required: true
 *         description: Updated property details
 *         schema:
 *           type: object
 *           required:
 *             - id
 *             - type
 *             - amenities
 *           properties:
 *             id:
 *               type: integer
 *               example: 1
 *             name:
 *               type: string
 *               example: "Updated 2BHK Apartment"
 *             description:
 *               type: string
 *               example: "New description for property"
 *             typeId:
 *               type: integer
 *               example: 2
 *             addressId:
 *               type: integer
 *               example: 102
 *             carpetArea:
 *               type: number
 *               example: 880
 *             age:
 *               type: number
 *               example: 5
 *             maintenancePrice:
 *               type: number
 *               example: 2000
 *             price:
 *               type: number
 *               example: 6000000
 *             finalPrice:
 *               type: number
 *               example: 5500000
 *             tax:
 *               type: number
 *               example: 5500000
 *             amenities:
 *               type: array
 *               items:
 *                 type: string
 *               example: ["Lift", "Gym", "Security"]
 *             furnishedType:
 *               type: string
 *               enum: [fully-furnished, semi-furnished, na]
 *               example: "fully-furnished"
 *             type:
 *               type: string
 *               enum: [sell, rent]
 *               example: "rent"
 *             availability:
 *               type: string
 *               format: date
 *               example: "2025-12-01"
 *             rentPerMonth:
 *               type: number
 *               example: 30000
 *             deposit:
 *               type: number
 *               example: 120000
 *             duration:
 *               type: number
 *               example: 12
 *             propertyStatus:
 *               type: string
 *               enum: [sold, rented, available]
 *               example: "available"
 *     responses:
 *       200:
 *         description: Property updated successfully
 *         schema:
 *           type: object
 *           properties:
 *             statusCode:
 *               type: integer
 *               example: 200
 *             success:
 *               type: boolean
 *               example: true
 *             message:
 *               type: string
 *               example: "Property updated successfully"
 *             data:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 1
 *       400:
 *         description: Validation error
 *       404:
 *         description: Property not found
 */

