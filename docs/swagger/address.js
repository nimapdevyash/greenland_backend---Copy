/**
 * @swagger
 * /address:
 *   post:
 *     tags:
 *       - Address
 *     summary: Add a new address
 *     parameters:
 *       - in: body
 *         name: body
 *         required: true
 *         schema:
 *           type: object
 *           required:
 *             - stateId
 *             - cityId
 *             - cityName
 *             - stateName
 *             - zipCode
 *             - landMark
 *             - longitude
 *             - latitude
 *           properties:
 *             stateId:
 *               type: number
 *               example: 1
 *             cityId:
 *               type: number
 *               example: 101
 *             cityName:
 *               type: string
 *               example: "Mumbai"
 *             stateName:
 *               type: string
 *               example: "Maharashtra"
 *             mainAddress1:
 *               type: string
 *               example: "123 Flat No"
 *             mainAddress2:
 *               type: string
 *               example: "Sunset Avenue"
 *             street:
 *               type: string
 *               example: "MG Road"
 *             zipCode:
 *               type: string
 *               example: "400001"
 *             landMark:
 *               type: string
 *               example: "Near Central Mall"
 *             longitude:
 *               type: string
 *               example: "72.8777"
 *             latitude:
 *               type: string
 *               example: "19.0760"
 *     responses:
 *       201:
 *         description: Address created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error

 *   get:
 *     tags:
 *       - Address
 *     summary: Get all addresses
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of addresses
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error

 * /address/{id}:
 *   get:
 *     tags:
 *       - Address
 *     summary: Get address by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         type: integer
 *         example: 10
 *     responses:
 *       200:
 *         description: Address found
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Address not found
 *       500:
 *         description: Server error

 *   put:
 *     tags:
 *       - Address
 *     summary: Update address by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         type: integer
 *         example: 10
 *       - in: body
 *         name: body
 *         required: true
 *         schema:
 *           type: object
 *           properties:
 *             stateId:
 *               type: number
 *               example: 2
 *             cityId:
 *               type: number
 *               example: 202
 *             cityName:
 *               type: string
 *               example: "Pune"
 *             stateName:
 *               type: string
 *               example: "Maharashtra"
 *             mainAddress1:
 *               type: string
 *               example: "New Block"
 *             mainAddress2:
 *               type: string
 *               example: "Hilltop Residency"
 *             street:
 *               type: string
 *               example: "FC Road"
 *             zipCode:
 *               type: string
 *               example: "411005"
 *             landMark:
 *               type: string
 *               example: "Near Shivaji Nagar"
 *             longitude:
 *               type: string
 *               example: "73.8567"
 *             latitude:
 *               type: string
 *               example: "18.5204"
 *     responses:
 *       200:
 *         description: Address updated
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Address not found
 *       500:
 *         description: Server error

 *   delete:
 *     tags:
 *       - Address
 *     summary: Delete address by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         type: integer
 *         example: 10
 *     responses:
 *       200:
 *         description: Address deleted
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Address not found
 *       500:
 *         description: Server error
 */
