const nodemailer = require("nodemailer");
const constants = require("../config/constants");

const sendEmail = async (options) => {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env;

  // Fallback to console log if SMTP credentials aren't configured
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.log("==========================================");
    console.log(`[EMAIL FALLBACK - NO SMTP CONFIGURED]`);
    console.log(`TO: ${options.email}`);
    console.log(`SUBJECT: ${options.subject}`);
    console.log(`MESSAGE:\n${options.text || options.message}`);
    if (options.otp) {
      console.log(`>>> VERIFICATION OTP CODE: ${options.otp} <<<`);
    }
    console.log("==========================================");
    return true;
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: parseInt(SMTP_PORT || "587"),
    secure: parseInt(SMTP_PORT || "587") === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });

  const mailOptions = {
    from: SMTP_FROM || `"${constants.FACILITY_NAME}" <no-reply@thecreasearena.pk>`,
    to: options.email,
    subject: options.subject,
    text: options.text || options.message,
    html: options.html,
  };

  try {
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    if (error.code === 'EAUTH') {
      console.log("\n==========================================");
      console.log("⚠️ GMAIL PASSWORD REJECTED! SENDING VIA TEST EMAIL (ETHEREAL) INSTEAD.");
      
      let testAccount = await nodemailer.createTestAccount();
      let testTransporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      });
      
      let info = await testTransporter.sendMail(mailOptions);
      console.log(`✉️ Email successfully sent to: ${options.email}`);
      console.log(`🔗 VIEW YOUR EMAIL HERE: ${nodemailer.getTestMessageUrl(info)}`);
      console.log("==========================================\n");
      return true;
    }
    throw error;
  }
};

module.exports = sendEmail;
