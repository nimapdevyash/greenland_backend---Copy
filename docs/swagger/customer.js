/**
 * @swagger
 * /customer:
 *   post:
 *     tags:
 *       - Customer
 *     summary: Create a new customer (authentication details)
 *     description: Creates a new customer with email and password.
 *     consumes:
 *       - application/json
 *     parameters:
 *       - in: body
 *         name: customer
 *         required: true
 *         schema:
 *           type: object
 *           required:
 *             - email
 *             - password
 *           properties:
 *             email:
 *               type: string
 *               format: email
 *               example: user@example.com
 *             password:
 *               type: string
 *               example: "StrongP@ss1"
 *     responses:
 *       201:
 *         description: Customer created successfully
 *       400:
 *         description: Validation error
 */

/**
 * @swagger
 * /customer/register:
 *   post:
 *     tags:
 *       - Customer
 *     summary: Register a new customer profile
 *     description: Registers a customer with user ID, name, language, and address.
 *     consumes:
 *       - application/json
 *     parameters:
 *       - in: body
 *         name: registration
 *         required: true
 *         schema:
 *           type: object
 *           required:
 *             - userId
 *             - firstName
 *             - lastName
 *             - languageId
 *             - addressId
 *           properties:
 *             userId:
 *               type: number
 *               example: 101
 *             firstName:
 *               type: string
 *               example: John
 *             lastName:
 *               type: string
 *               example: Doe
 *             languageId:
 *               type: number
 *               example: 1
 *             addressId:
 *               type: number
 *               example: 42
 *     responses:
 *       201:
 *         description: Registration successful
 *       400:
 *         description: Validation error
 */

/**
 * @swagger
 * /customer/{id}:
 *   put:
 *     tags:
 *       - Customer
 *     summary: Update an existing customer
 *     description: Updates customer details by ID.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         type: integer
 *       - in: body
 *         name: customer
 *         schema:
 *           type: object
 *           properties:
 *             firstName:
 *               type: string
 *             lastName:
 *               type: string
 *             email:
 *               type: string
 *             mobile:
 *               type: string
 *             languageId:
 *               type: number
 *             addressId:
 *               type: string
 *     responses:
 *       200:
 *         description: Customer updated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Customer not found
 */

/**
 * @swagger
 * /customer:
 *   get:
 *     tags:
 *       - Customer
 *     summary: Get all customers
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all customers
 */

/**
 * @swagger
 * /customer/{id}:
 *   get:
 *     tags:
 *       - Customer
 *     summary: Get a customer by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         type: integer
 *     responses:
 *       200:
 *         description: Customer details
 *       404:
 *         description: Customer not found
 */

/**
 * @swagger
 * /customer/{id}:
 *   delete:
 *     tags:
 *       - Customer
 *     summary: Delete a customer by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         type: integer
 *     responses:
 *       200:
 *         description: Customer deleted
 *       404:
 *         description: Customer not found
 */