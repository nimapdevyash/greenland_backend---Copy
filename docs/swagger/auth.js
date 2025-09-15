

/**
 * @swagger
 * /auth/login:
 *   post:
 *     tags:
 *       - Auth
 *     summary: User Login
 *     description: Allows a registered user to log in using email and password.
 *     consumes:
 *       - application/json
 *     parameters:
 *       - in: body
 *         name: credentials
 *         required: true
 *         schema:
 *           type: object
 *           required:
 *             - email
 *             - password
 *           properties:
 *             email:
 *               type: string
 *               example: example@email.com
 *             password:
 *               type: string
 *               example: Pass@1234
 *     responses:
 *       200:
 *         description: User Logged In Successfully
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
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: User Logged In Sucessfully
 *                 code:
 *                   type: integer
 *                   example: 200
 *             data:
 *               type: object
 *               properties:
 *                 userId:
 *                   type: integer
 *                   example: 4
 *                 token:
 *                   type: string
 *                   example: JWT_TOKEN
 *       404:
 *         description: Invalid email or password
 *         schema:
 *           type: object
 *           properties:
 *             statusCode:
 *               type: integer
 *               example: 404
 *             error:
 *               type: string
 *               example: Invalid email or password
 */



/**
 * @swagger
 * /auth/forgot-password:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Forgot Password
 *     description: Sends an OTP to the user's email to initiate password reset.
 *     consumes:
 *       - application/json
 *     parameters:
 *       - in: body
 *         name: email
 *         required: true
 *         description: Email address of the user requesting password reset.
 *         schema:
 *           type: object
 *           required:
 *             - email
 *           properties:
 *             email:
 *               type: string
 *               format: email
 *               example: "example@email.com"
 *     responses:
 *       200:
 *         description: OTP sent successfully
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
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: OTP Sent Successfully
 *                 code:
 *                   type: integer
 *                   example: 200
 *             data:
 *               type: object
 *               properties:
 *                 referenceCode:
 *                   type: string
 *                   format: uuid
 *                   example: c91b6c6f-04e4-4386-897d-261e6ad0f286
 *       404:
 *         description: User not found
 *         schema:
 *           type: object
 *           properties:
 *             statusCode:
 *               type: integer
 *               example: 404
 *             error:
 *               type: string
 *               example: No user found with this email
 */


/**
 * @swagger
 * /auth/verify-otp:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Verify OTP
 *     description: Verifies the OTP sent to the user for actions like password reset or verification. valid action_types are ["Email Verification","Mobile Verification","Forgot Password" ]
 *     consumes:
 *       - application/json
 *     parameters:
 *       - in: body
 *         name: verifyOtpPayload
 *         required: true
 *         description: OTP verification details
 *         schema:
 *           type: object
 *           required:
 *             - otp
 *             - referenceCode
 *             - actionType
 *           properties:
 *             otp:
 *               type: string
 *               example: "249701"
 *             referenceCode:
 *               type: string
 *               format: uuid
 *               example: "768a3b11-cd0e-42ca-9653-4dda88d195c4"
 *             actionType:
 *               type: string
 *               enum:
 *                 - Email Verification
 *                 - Mobile Verification
 *                 - Forgot Password
 *               example: "Forgot Password"
 *     responses:
 *       200:
 *         description: OTP verified successfully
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
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Otp Verified Successfully
 *                 code:
 *                   type: integer
 *                   example: 200
 *             data:
 *               type: object
 *               properties:
 *                 accessToken:
 *                   type: string
 *                   example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *       400:
 *         description: OTP has expired
 *         schema:
 *           type: object
 *           properties:
 *             statusCode:
 *               type: integer
 *               example: 400
 *             error:
 *               type: string
 *               example: Otp expired
 *       404:
 *         description: OTP is invalid
 *         schema:
 *           type: object
 *           properties:
 *             statusCode:
 *               type: integer
 *               example: 404
 *             error:
 *               type: string
 *               example: Otp is invalid
 */


/**
 * @swagger
 * /auth/reset-password:
 *   put:
 *     tags:
 *       - Auth
 *     summary: Reset Password
 *     description: Resets the user's password using a valid JWT token.
 *     consumes:
 *       - application/json
 *     parameters:
 *       - in: body
 *         name: resetPasswordPayload
 *         required: true
 *         description: New password and verification token
 *         schema:
 *           type: object
 *           required:
 *             - password
 *             - token
 *           properties:
 *             password:
 *               type: string
 *               example: Nimap@1234
 *             token:
 *               type: string
 *               example: JWT_TOKEN
 *     responses:
 *       200:
 *         description: Password updated successfully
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
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Password updated successfully
 *                 code:
 *                   type: integer
 *                   example: 200
 *             data:
 *               type: object
 *               example: {}
 *       400:
 *         description: Bad request (e.g., invalid token or missing fields)
 *         schema:
 *           type: object
 *           properties:
 *             statusCode:
 *               type: integer
 *               example: 400
 *             error:
 *               type: string
 *               example:  Invalid Access Token
 */
/**
 * @swagger
 * /auth/verify-email:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Verify Email
 *     description: Sends an OTP to the user's email for email verification if not already verified.
 *     consumes:
 *       - application/json
 *     parameters:
 *       - in: body
 *         name: body
 *         description: User ID for which email needs to be verified
 *         required: true
 *         schema:
 *           type: object
 *           required:
 *             - userId
 *           properties:
 *             userId:
 *               type: integer
 *               example: 1
 *     responses:
 *       200:
 *         description: OTP sent successfully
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
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: OTP Sent Successfully
 *                 code:
 *                   type: integer
 *                   example: 200
 *             data:
 *               type: object
 *               properties:
 *                 referenceCode:
 *                   type: string
 *                   example: d94652d7-1f48-4e9b-8f2e-4740e54ef071
 *       409:
 *         description: Email is already verified
 *         schema:
 *           type: object
 *           properties:
 *             statusCode:
 *               type: integer
 *               example: 409
 *             error:
 *               type: string
 *               example: Email is Already Verified
 */




/**
 * @swagger
 * /auth/customer-login:
 *   post:
 *     tags:
 *       - Auth
 *     summary: User Login
 *     description: Allows a registered user to log in using email and password.
 *     consumes:
 *       - application/json
 *     parameters:
 *       - in: body
 *         name: credentials
 *         required: true
 *         schema:
 *           type: object
 *           required:
 *             - email
 *             - password
 *           properties:
 *             email:
 *               type: string
 *               example: naeemkhan@nimapinfotech.com
 *             password:
 *               type: string
 *               example: Admin@123
 *     responses:
 *       200:
 *         description: User Logged In Successfully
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
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: User Logged In Sucessfully
 *                 code:
 *                   type: integer
 *                   example: 200
 *             data:
 *               type: object
 *               properties:
 *                 userId:
 *                   type: integer
 *                   example: 4
 *                 token:
 *                   type: string
 *                   example: JWT_TOKEN
 *       404:
 *         description: Invalid email or password
 *         schema:
 *           type: object
 *           properties:
 *             statusCode:
 *               type: integer
 *               example: 404
 *             error:
 *               type: string
 *               example: Invalid email or password
 */



/**
 * @swagger
 * /auth/customer-forgot-password:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Forgot Password
 *     description: Sends an OTP to the user's email to initiate password reset.
 *     consumes:
 *       - application/json
 *     parameters:
 *       - in: body
 *         name: email
 *         required: true
 *         description: Email address of the user requesting password reset.
 *         schema:
 *           type: object
 *           required:
 *             - email
 *           properties:
 *             email:
 *               type: string
 *               format: email
 *               example: "example@email.com"
 *     responses:
 *       200:
 *         description: OTP sent successfully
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
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: OTP Sent Successfully
 *                 code:
 *                   type: integer
 *                   example: 200
 *             data:
 *               type: object
 *               properties:
 *                 referenceCode:
 *                   type: string
 *                   format: uuid
 *                   example: c91b6c6f-04e4-4386-897d-261e6ad0f286
 *       404:
 *         description: User not found
 *         schema:
 *           type: object
 *           properties:
 *             statusCode:
 *               type: integer
 *               example: 404
 *             error:
 *               type: string
 *               example: No user found with this email
 */


/**
 * @swagger
 * /auth/customer-verify-otp:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Verify OTP
 *     description: Verifies the OTP sent to the user for actions like password reset or verification. valid action_types are ["Email Verification","Mobile Verification","Forgot Password" ]
 *     consumes:
 *       - application/json
 *     parameters:
 *       - in: body
 *         name: verifyOtpPayload
 *         required: true
 *         description: OTP verification details
 *         schema:
 *           type: object
 *           required:
 *             - otp
 *             - referenceCode
 *             - actionType
 *           properties:
 *             otp:
 *               type: string
 *               example: "249701"
 *             referenceCode:
 *               type: string
 *               format: uuid
 *               example: "768a3b11-cd0e-42ca-9653-4dda88d195c4"
 *             actionType:
 *               type: string
 *               enum:
 *                 - Email Verification
 *                 - Mobile Verification
 *                 - Forgot Password
 *               example: "Forgot Password"
 *     responses:
 *       200:
 *         description: OTP verified successfully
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
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Otp Verified Successfully
 *                 code:
 *                   type: integer
 *                   example: 200
 *             data:
 *               type: object
 *               properties:
 *                 accessToken:
 *                   type: string
 *                   example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *       400:
 *         description: OTP has expired
 *         schema:
 *           type: object
 *           properties:
 *             statusCode:
 *               type: integer
 *               example: 400
 *             error:
 *               type: string
 *               example: Otp expired
 *       404:
 *         description: OTP is invalid
 *         schema:
 *           type: object
 *           properties:
 *             statusCode:
 *               type: integer
 *               example: 404
 *             error:
 *               type: string
 *               example: Otp is invalid
 */


/**
 * @swagger
 * /auth/customer-reset-password:
 *   put:
 *     tags:
 *       - Auth
 *     summary: Reset Password
 *     description: Resets the user's password using a valid JWT token.
 *     consumes:
 *       - application/json
 *     parameters:
 *       - in: body
 *         name: resetPasswordPayload
 *         required: true
 *         description: New password and verification token
 *         schema:
 *           type: object
 *           required:
 *             - password
 *             - token
 *           properties:
 *             password:
 *               type: string
 *               example: Nimap@1234
 *             token:
 *               type: string
 *               example: JWT_TOKEN
 *     responses:
 *       200:
 *         description: Password updated successfully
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
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Password updated successfully
 *                 code:
 *                   type: integer
 *                   example: 200
 *             data:
 *               type: object
 *               example: {}
 *       400:
 *         description: Bad request (e.g., invalid token or missing fields)
 *         schema:
 *           type: object
 *           properties:
 *             statusCode:
 *               type: integer
 *               example: 400
 *             error:
 *               type: string
 *               example:  Invalid Access Token
 */

/**
 * @swagger
 * /auth/customer-verify-email:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Verify Email
 *     description: Sends an OTP to the user's email for email verification if not already verified.
 *     consumes:
 *       - application/json
 *     parameters:
 *       - in: body
 *         name: body
 *         description: User ID for which email needs to be verified
 *         required: true
 *         schema:
 *           type: object
 *           required:
 *             - userId
 *           properties:
 *             userId:
 *               type: integer
 *               example: 1
 *     responses:
 *       200:
 *         description: OTP sent successfully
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
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: OTP Sent Successfully
 *                 code:
 *                   type: integer
 *                   example: 200
 *             data:
 *               type: object
 *               properties:
 *                 referenceCode:
 *                   type: string
 *                   example: d94652d7-1f48-4e9b-8f2e-4740e54ef071
 *       409:
 *         description: Email is already verified
 *         schema:
 *           type: object
 *           properties:
 *             statusCode:
 *               type: integer
 *               example: 409
 *             error:
 *               type: string
 *               example: Email is Already Verified
 */

/**
 * @swagger
 * /auth/customer-verify-mobile:
 *   post:
 *     tags:
 *       - Auth
 *     summary: Verify Mobile
 *     description: Sends an OTP to the user's mobile for verification.
 *     consumes:
 *       - application/json
 *     parameters:
 *       - in: body
 *         name: body
 *         description: User ID and mobile number for verification
 *         required: true
 *         schema:
 *           type: object
 *           required:
 *             - userId
 *             - mobile
 *           properties:
 *             userId:
 *               type: integer
 *               example: 1
 *             mobile:
 *               type: string
 *               example: "9876543210"
 *     responses:
 *       200:
 *         description: OTP sent successfully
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
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: OTP Sent Successfully
 *                 code:
 *                   type: integer
 *                   example: 200
 *             data:
 *               type: object
 *               properties:
 *                 referenceCode:
 *                   type: string
 *                   example: d94652d7-1f48-4e9b-8f2e-4740e54ef071
 *       409:
 *         description: Mobile number is already verified
 *         schema:
 *           type: object
 *           properties:
 *             statusCode:
 *               type: integer
 *               example: 409
 *             error:
 *               type: string
 *               example: Mobile is Already Verified
 */
