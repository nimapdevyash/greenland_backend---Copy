exports.verifyEmailTemplate = ({ name, otp }) => `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Email Verification</title>
  </head>
  <body style="font-family: Arial, sans-serif; background-color: #ffffff; margin: 0; padding: 20px; color: #333;">
    <div style="background-color: #d32f2f; color: white; padding: 15px; text-align: center; font-size: 20px; font-weight: bold;">
      Email Verification
    </div>

    <div style="margin: 30px auto 10px auto; max-width: 500px; text-align: left;">
      <p style="margin-bottom: 10px;">Hi ${name ? name : ""},</p>
      <p style="margin-bottom: 10px;">Thank you for signing up with <strong>Greenland</strong>.</p>
      <p style="margin-bottom: 10px;">Use the OTP below to verify your email address:</p>

      <div style="font-size: 28px; font-weight: bold; background-color: #fcebea; color: #d32f2f; padding: 10px 20px; display: inline-block; margin: 20px 0; letter-spacing: 4px;">
        ${otp}
      </div>

      <p style="margin-bottom: 10px;">This OTP is valid for 3 minutes.</p>
      <p style="margin-bottom: 10px;">If you did not request this, please ignore this email.</p>
    </div>

  </body>
</html>

`;
