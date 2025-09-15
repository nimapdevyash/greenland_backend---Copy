/**
 * @swagger
 * /subscriber/seller:
 *   get:
 *     tags:
 *       - Subscriber
 *     summary: Fetch Seller Subscribers
 *     description: Retrieve a paginated list of subscribers who are sellers.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         required: false
 *         schema:
 *           type: integer
 *           example: 1
 *         description: Page number for pagination.
 *       - in: query
 *         name: limit
 *         required: false
 *         schema:
 *           type: integer
 *           example: 10
 *         description: Number of records per page.
 *       - in: query
 *         name: status
 *         required: false
 *         schema:
 *           type: string
 *           enum: [active, inactive, suspended]
 *           example: active
 *         description: Filter users by status.
 *       - in: query
 *         name: search
 *         required: false
 *         schema:
 *           type: string
 *           example: john
 *         description: Search keyword (name, email, etc.)
 *     responses:
 *       200:
 *         description: A list of buyer customers.
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /subscriber/service-provider:
 *   get:
 *     tags:
 *       - Subscriber
 *     summary: Fetch Service Provider Subscribers.
 *     description: Retrieve a paginated list of subscribers who are service provider.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         required: false
 *         schema:
 *           type: integer
 *           example: 1
 *         description: Page number for pagination.
 *       - in: query
 *         name: limit
 *         required: false
 *         schema:
 *           type: integer
 *           example: 10
 *         description: Number of records per page.
 *       - in: query
 *         name: status
 *         required: false
 *         schema:
 *           type: string
 *           enum: [active, inactive, suspended]
 *           example: active
 *         description: Filter users by status.
 *       - in: query
 *         name: search
 *         required: false
 *         schema:
 *           type: string
 *           example: smith
 *         description: Search keyword (name, email, etc.)
 *     responses:
 *       200:
 *         description: A list of seller customers.
 *       401:
 *         description: Unauthorized
 */