/**
 * @swagger
 * /subscription:
 *   get:
 *     tags:
 *       - Subscription
 *     summary: Get all subscriptions
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all subscriptions
 *       401:
 *         description: Unauthorized
 * 
 *   post:
 *     tags:
 *       - Subscription
 *     summary: Create a new subscription
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: body
 *         name: body
 *         required: true
 *         description: Subscription creation payload
 *         schema:
 *           type: object
 *           required:
 *             - subscriptionPlanId
 *           properties:
 *             subscriptionPlanId:
 *               type: number
 *               example: 1
 *     responses:
 *       201:
 *         description: Subscription created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized

 * /subscription/my-subscription:
 *   get:
 *     tags:
 *       - Subscription
 *     summary: Get logged-in user's subscriptions
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of current user's subscriptions
 *       401:
 *         description: Unauthorized

 * /subscription/{id}:
 *   get:
 *     tags:
 *       - Subscription
 *     summary: Get subscription by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         type: integer
 *         description: Subscription ID
 *     responses:
 *       200:
 *         description: Subscription details
 *       404:
 *         description: Subscription not found
 *       401:
 *         description: Unauthorized
 * 
 *   put:
 *     tags:
 *       - Subscription
 *     summary: Update subscription status
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         type: integer
 *         description: Subscription ID
 *       - in: body
 *         name: body
 *         required: true
 *         description: Subscription status update payload
 *         schema:
 *           type: object
 *           required:
 *             - id
 *             - status
 *           properties:
 *             id:
 *               type: number
 *               example: 1
 *             status:
 *               type: string
 *               enum: [active, expired, cancelled]
 *               example: active
 *     responses:
 *       200:
 *         description: Subscription updated successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 * 
 *   delete:
 *     tags:
 *       - Subscription
 *     summary: Delete a subscription by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         type: integer
 *         description: Subscription ID
 *     responses:
 *       200:
 *         description: Subscription deleted successfully
 *       404:
 *         description: Subscription not found
 *       401:
 *         description: Unauthorized
 */
