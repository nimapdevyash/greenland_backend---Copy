/**
 * @swagger
 * /buyer/my-properties:
 *   get:
 *     tags:
 *       - Buyer
 *     summary: Get user's interested properties
 *     description: Fetches a list of properties the logged-in user is interested in.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of interested properties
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
 *               example: "Interested properties fetched successfully"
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
 * /buyer:
 *   get:
 *     tags:
 *       - Buyer
 *     summary: Get all interested properties
 *     description: Returns a list of all interested properties. Can be paginated.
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
 *         description: All interested properties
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
 *               example: "All interested properties fetched successfully"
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
 * /buyer/{id}:
 *   post:
 *     tags:
 *       - Buyer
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
 *         description: Property interest details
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
 * /buyer/{id}:
 *   get:
 *     tags:
 *       - Buyer
 *     summary: Get Property interest status by property ID
 *     description: Returns the Property interest status of the logged-in user for a specific property.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         type: string
 *         description: Property ID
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
 * /buyer/{id}:
 *   put:
 *     tags:
 *       - Buyer
 *     summary: Update interest status for a property
 *     description: Updates the Property interest for a given property.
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
 * /buyer/{id}:
 *   delete:
 *     tags:
 *       - Buyer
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

/**
 * @swagger
 * /buyer/sell-prospect-download:
 *   post:
 *     tags:
 *       - Buyer
 *     summary: Download buyer prospect for a property
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: body
 *         name: body
 *         description: Property ID for which the buyer prospect is requested
 *         required: true
 *         schema:
 *           type: object
 *           required:
 *             - propertyId
 *           properties:
 *             propertyId:
 *               type: number
 *               example: 101
 *     responses:
 *       200:
 *         description: Prospect download successful
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
