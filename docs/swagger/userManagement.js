/**
 * @swagger
 * /user-management/buyer:
 *   get:
 *     tags:
 *       - User Management
 *     summary: Fetch Buyer Customers
 *     description: Retrieve a paginated list of customers who are buyers.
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
 * /user-management/seller:
 *   get:
 *     tags:
 *       - User Management
 *     summary: Fetch Seller Customers
 *     description: Retrieve a paginated list of customers who are sellers.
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

/**
 * @swagger
 * /user-management/service-provider:
 *   get:
 *     tags:
 *       - User Management
 *     summary: Fetch Service Provider Customers
 *     description: Retrieve a paginated list of customers who are service providers.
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
 *           example: suspended
 *         description: Filter users by status.
 *       - in: query
 *         name: search
 *         required: false
 *         schema:
 *           type: string
 *           example: michael
 *         description: Search keyword (name, email, etc.)
 *     responses:
 *       200:
 *         description: A list of service provider customers.
 *       401:
 *         description: Unauthorized
 */
