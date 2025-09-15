const { emailEnqueValidation } = require("../src/validators/commonValidators");
const constants = require("./constants");
const sendEmail = require("./emailService");

const mailQueue = [];
let bulkMailIntervalId = null;

// we write this way so as to get suggestions
exports.enqueueEmail = async ({to , html , subject , filepath }) => {
  await emailEnqueValidation.validateAsync({to , html , subject , filepath});
  mailQueue.push({ to, html, subject, filepath});
};

exports.startBulkMailService = () => {
  if (bulkMailIntervalId) return; 
  bulkMailIntervalId = setInterval(() => {
    exports.sendBulkMail();
  }, constants.BulkMailBufferInterval);
};

exports.stopBulkMailService = () => {
  if (bulkMailIntervalId) {
    clearInterval(bulkMailIntervalId);
    bulkMailIntervalId = null;
  }
};

exports.sendBulkMail = async () => {
  if (!mailQueue.length) return;

  const batchSize = constants.BulkMailBatchSize ;
  const mailsToSend = mailQueue.splice(0, batchSize);

  await Promise.all(
    mailsToSend.map(async (mailInfo) => {
      try {
        await sendEmail(mailInfo);
      } catch (err) {
        console.error("Failed to send email:", mailInfo, err);

        // push back to queue for retry
        mailQueue.push(mailInfo);
      }
    })
  );
};
