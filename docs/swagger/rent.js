/**
 * @swagger
 * /rent/my-rentals:
 *   get:
 *     tags:
 *       - Rent
 *     summary: Get user's interested rentals
 *     description: Fetches a list of properties the logged-in user is interested in.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of interested rentals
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
 *               example: "Interested rentals fetched successfully"
 *             data:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   propertyId:
 *                     type: number
 *                     example: 12
 *                   isInterested:
 *                     type: boolean
 *                     example: true
 */

/**
 * @swagger
 * /rent:
 *   get:
 *     tags:
 *       - Rent
 *     summary: Get all interested rentals
 *     description: Returns a list of all interested rentals. Can be paginated.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         required: false
 *         schema:
 *           type: integer
 *           example: 1
 *       - in: query
 *         name: limit
 *         required: false
 *         schema:
 *           type: integer
 *           example: 10
 *     responses:
 *       200:
 *         description: All interested rentals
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
 *               example: "All interested rentals fetched successfully"
 *             data:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   propertyId:
 *                     type: number
 *                     example: 12
 *                   isInterested:
 *                     type: boolean
 *                     example: true
 */

/**
 * @swagger
 * /rent/{id}:
 *   post:
 *     tags:
 *       - Rent
 *     summary: Mark interest in a property
 *     description: Allows the logged-in user to mark a property as interested.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         type: string
 *         description: Property ID
 *       - in: body
 *         name: body
 *         required: true
 *         description: Rental interest details
 *         schema:
 *           type: object
 *           required:
 *             - contactMessage
 *             - visitDate
 *           properties:
 *             contactMessage:
 *               type: string
 *               example: "I'm interested in visiting this property."
 *             visitDate:
 *               type: string
 *               format: date-time
 *               example: "2025-08-06 12:34:03"
 *     responses:
 *       201:
 *         description: Interest recorded successfully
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
 *               example: "Interest recorded successfully"
 *             data:
 *               type: object
 *               properties:
 *                 referenceCode:
 *                   type: string
 *                   example: "76a2c3a1-b000-4567-88cc-92deff04f45e"
 */


/**
 * @swagger
 * /rent/{id}:
 *   get:
 *     tags:
 *       - Rent
 *     summary: Get rental interest status by property ID
 *     description: Returns the rental interest status of the logged-in user for a specific property.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         type: string
 *         description: Rental ID
 *     responses:
 *       200:
 *         description: Interest status fetched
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
 *               example: "Interest status fetched"
 *             data:
 *               type: object
 *               properties:
 *                 isInterested:
 *                   type: boolean
 *                   example: true
 */

/**
 * @swagger
 * /rent/{id}:
 *   put:
 *     tags:
 *       - Rent
 *     summary: Update interest status for a property
 *     description: Updates the rental interest for a given property.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         type: string
 *         description: Rental ID
 *       - in: body
 *         name: body
 *         required: true
 *         description: Update payload
 *         schema:
 *           type: object
 *           properties:
 *             status:
 *               type: string
 *               enum: [interested, approved, rejected, sold, rented]
 *               example: approved
 *             rejectionReason:
 *               type: string
 *               example: "The property is not suitable."
 *             contactMessage:
 *               type: string
 *               example: "Changed my message."
 *             visitDate:
 *               type: string
 *               format: date-time
 *               example: "2025-08-06 15:45:00"
 *     responses:
 *       200:
 *         description: Interest updated successfully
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
 *               example: "Interest updated successfully"
 */

/**
 * @swagger
 * /rent/{id}:
 *   delete:
 *     tags:
 *       - Rent
 *     summary: Remove interest in a property
 *     description: Removes the user's interest from the given property.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         type: string
 *         description: Property ID
 *     responses:
 *       204:
 *         description: Interest removed successfully
 *         schema:
 *           type: object
 *           properties:
 *             statusCode:
 *               type: integer
 *               example: 204
 *             success:
 *               type: boolean
 *               example: true
 *             message:
 *               type: string
 *               example: "Interest removed"
 */
