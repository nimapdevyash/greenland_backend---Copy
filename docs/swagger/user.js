/**
 * @swagger
 * /user:
 *   post:
 *     tags:
 *       - User
 *     summary: Create a new user
 *     description: Creates a new user with email and password.
 *     consumes:
 *       - application/json
 *     parameters:
 *       - in: body
 *         name: body
 *         required: true
 *         description: User registration details
 *         schema:
 *           type: object
 *           required:
 *             - email
 *             - password
 *           properties:
 *             email:
 *               type: string
 *               example: "example@email.com"
 *             password:
 *               type: string
 *               example: "Pass@12345"
 *     responses:
 *       201:
 *         description: User created successfully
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
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "User Created Sucessfully"
 *                 code:
 *                   type: integer
 *                   example: 201
 *             data:
 *               type: object
 *               properties:
 *                 referenceCode:
 *                   type: string
 *                   example: "768900c2-a61f-4538-a256-79a3f39c4532"
 *       409:
 *         description: User already exists
 *         schema:
 *           type: object
 *           properties:
 *             statusCode:
 *               type: integer
 *               example: 409
 *             error:
 *               type: string
 *               example: "User already exists"
 */
