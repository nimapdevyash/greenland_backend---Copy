/**
 * @swagger
 * /agreement:
 *   get:
 *     tags:
 *       - Agreement
 *     summary: Get all agreements
 *     description: Fetch a list of all agreements.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of agreements
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /agreement/{id}:
 *   get:
 *     tags:
 *       - Agreement
 *     summary: Get agreement by ID
 *     description: Fetch a single agreement by its ID.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         type: integer
 *         description: Agreement ID
 *     responses:
 *       200:
 *         description: Agreement details
 *       404:
 *         description: Agreement not found
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /agreement/{id}:
 *   post:
 *     tags:
 *       - Agreement
 *     summary: Create an agreement for a purchase request ID which status is approved
 *     description: Create an agreement associated with a given ID.
 *     security:
 *       - bearerAuth: []
 *     consumes:
 *       - application/json
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         type: integer
 *         description: Target Property Purchase Request ID for creating the agreement.
 *     responses:
 *       201:
 *         description: Agreement created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /agreement/{id}:
 *   put:
 *     tags:
 *       - Agreement
 *     summary: Update an existing agreement
 *     description: Modify details of an existing agreement by ID.
 *     security:
 *       - bearerAuth: []
 *     consumes:
 *       - application/json
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         type: integer
 *         description: Agreement ID
 *       - in: body
 *         name: agreement
 *         required: true
 *         schema:
 *           type: object
 *           properties:
 *             documentId:
 *               type: number
 *               example: 101
 *             rejectionReason:
 *               type: string
 *               example: "Missing signature"
 *             status:
 *               type: string
 *               enum:
 *                 - pending
 *                 - approved
 *                 - rejected
 *               example: approved
 *             payment:
 *               type: number
 *               example: 5000
 *     responses:
 *       200:
 *         description: Agreement updated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Agreement not found
 *       401:
 *         description: Unauthorized
 */


/**
 * @swagger
 * /agreement/{id}:
 *   delete:
 *     tags:
 *       - Agreement
 *     summary: Delete an agreement
 *     description: Remove an agreement by its ID.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         type: integer
 *         description: Agreement ID
 *     responses:
 *       200:
 *         description: Agreement deleted successfully
 *       404:
 *         description: Agreement not found
 *       401:
 *         description: Unauthorized
 */
