/**
 * @swagger
 * /service-provider:
 *   post:
 *     tags:
 *       - Service Provider
 *     summary: Create a new service provider
 *     description: Creates a service provider with file uploads for document verification and media.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - serviceId
 *               - businessName
 *               - price
 *               - description
 *             properties:
 *               serviceId:
 *                 type: integer
 *                 minimum: 1
 *                 example: 10
 *               businessName:
 *                 type: string
 *                 maxLength: 100
 *                 example: "Elite Home Cleaning"
 *               price:
 *                 type: number
 *                 format: float
 *                 example: 150.50
 *               description:
 *                 type: string
 *                 example: "Professional cleaning services for residential properties."
 *               serviceSpecializationId:
 *                 type: integer
 *                 example: 3
 *               documentVerification:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *                 description: Up to 10 files for document verification
 *               media:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *                 description: Up to 10 media files
 *     responses:
 *       '201':
 *         description: Service provider created successfully
 *       '400':
 *         description: Validation error
 *       '401':
 *         description: Unauthorized
 */