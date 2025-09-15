/**
 * @swagger
 * /subscription-plan:
 *   get:
 *     tags:
 *       - Subscription Plan
 *     summary: Fetch all subscription plans
 *     description: Retrieve a list of all subscription plans.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of subscription plans
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /subscription-plan/{id}:
 *   get:
 *     tags:
 *       - Subscription Plan
 *     summary: Get a subscription plan by ID
 *     description: Retrieve a specific subscription plan using its ID.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the subscription plan
 *     responses:
 *       200:
 *         description: Subscription plan details
 *       404:
 *         description: Subscription plan not found
 *       401:
 *         description: Unauthorized
 */



/**
 * @swagger
 * /subscription-plan/{id}:
 *   delete:
 *     tags:
 *       - Subscription Plan
 *     summary: Delete a subscription plan by ID
 *     description: Remove a subscription plan from the system using its ID.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the subscription plan to delete
 *     responses:
 *       200:
 *         description: Subscription plan deleted successfully
 *       404:
 *         description: Subscription plan not found
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /subscription-plan:
 *   post:
 *     tags:
 *       - Subscription Plan
 *     summary: Create a new subscription plan
 *     description: Add a new subscription plan with required details.
 *     consumes:
 *       - application/json
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: body
 *         name: subscriptionPlan
 *         required: true
 *         schema:
 *           type: object
 *           required:
 *             - name
 *             - duration
 *             - amount
 *             - type
 *           properties:
 *             name:
 *               type: string
 *               example: Premium Plan
 *             duration:
 *               type: number
 *               example: 12
 *             amount:
 *               type: number
 *               example: 499.99
 *             commissionRate:
 *               type: number
 *               example: 15
 *             type:
 *               type: string
 *               enum:
 *                 - seller
 *                 - service-provider
 *               example: seller
 *     responses:
 *       201:
 *         description: Subscription plan created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /subscription-plan/{id}:
 *   put:
 *     tags:
 *       - Subscription Plan
 *     summary: Update an existing subscription plan
 *     description: Modify the details of an existing subscription plan.
 *     consumes:
 *       - application/json
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         type: integer
 *         description: ID of the subscription plan
 *       - in: body
 *         name: subscriptionPlan
 *         required: true
 *         schema:
 *           type: object
 *           properties:
 *             name:
 *               type: string
 *               example: Updated Plan
 *             duration:
 *               type: number
 *               example: 6
 *             amount:
 *               type: number
 *               example: 299.99
 *             commissionRate:
 *               type: number
 *               example: 15
 *             type:
 *               type: string
 *               enum:
 *                 - seller
 *                 - service-provider
 *               example: seller
 *     responses:
 *       200:
 *         description: Subscription plan updated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Subscription plan not found
 *       401:
 *         description: Unauthorized
 */
