/* eslint-disable no-console */
const cron = require("node-cron");
const db = require("../../src/models");
const moment = require('moment');
const commonFunctions = require("../commonFunctions");
const { subscription_status_enums, payment_status_enums } = require("../enums");
const { Op, fn, col} = require("sequelize");
const { InternalServerError } = require("../customError");
const constants = require("../constants");
const { enqueueEmail } = require("../sendBulkMail");
const { populateTemplate } = require("../templatePopulate");

const cronTiming = constants.CRON

const expiredSubscriptionsSubscribers = [];
const expiredSubscriptionIds = [];
const soonToBeExpiredSubscriptionSubscribers = [];

exports.updatePropertyListing = () => {
  cron.schedule(cronTiming, async () => {
    console.log( "Running cron job for updating the listing and cheaking the subcription for property listing");

    try {
      const subcriptions = await commonFunctions.findAll(db.subscription, {
        condition: {
          status: subscription_status_enums.active,
          paymentStatus: payment_status_enums.paid,
        },
        include: [{ model: db.customer, as: "subscriber" }],
        attributes: [
          "subscriberId",
          [fn("MAX", col("end_date")), "latestEndDate"],
        ],
        group: [
          "subscriberId",
          "subscriber.id",
          "subscriber.first_name",
          "subscriber.last_name",
          "subscriber.address_id",
          "subscriber.mobile",
          "subscriber.email",
          "subscriber.mit_id",
          "subscriber.password",
          "subscriber.language_id",
          "subscriber.is_verified",
          "subscriber.email_verified",
          "subscriber.mobile_verified",
          "subscriber.status",
          "subscriber.registration_id",
          "subscriber.created_at",
          "subscriber.updated_at",
          "subscriber.deleted_at",
        ],
        raw: true,
      });

      for (const subscription of subcriptions.rows) {
        const endDate = moment(subscription.latestEndDate);
        const daysLeft = endDate.diff(moment(), "days");

        if (daysLeft < 0) {
          expiredSubscriptionsSubscribers.push(subscription?.subscriber);
          expiredSubscriptionIds.push(subscription?.id);
        } else {
          soonToBeExpiredSubscriptionSubscribers.push({
            subscriber: subcriptions.subscriber,
            expiresIn: daysLeft,
          });
        }
      }

      const removedListingRecords = await commonFunctions.update( db.property, { ownerId: { [Op.in]: expiredSubscriptionsSubscribers.map( (subscriberData) => subscriberData.id)} }, { isListed: false });
      if(removedListingRecords[0] !== expiredSubscriptionsSubscribers.length) throw new InternalServerError();
      console.log( `Removed the Listing of the ${expiredSubscriptionsSubscribers.length} Users`);

      // mark the subscriptions as expired
      const subscriptionRecords = await commonFunctions.update( db.subscription, { id: { [Op.in]: expiredSubscriptionIds } }, { status: subscription_status_enums.expired });
      if (subscriptionRecords[0] != expiredSubscriptionIds.length) throw new InternalServerError( "Unable to mark expired to the expired subscriptions");
      console.log(`Marked ${expiredSubscriptionIds.length} subscriptions as expired`);

      const expiredSubscriptionTemplateEmail = await commonFunctions.findOne( db.emailTemplate, { condition: { name: constants.email_templates.expired_subscription } });
      if (!expiredSubscriptionIds) throw new InternalServerError( "No template found for: " + constants.email_templates.expired_subscription);

      const expiredSubscribersEmails = expiredSubscriptionsSubscribers.map(subscriberInfo => subscriberInfo.email) ;

      while(expiredSubscribersEmails.length) {
        enqueueEmail({
          to: expiredSubscribersEmails.splice(0, 100), // 100 is a limit imposed by the gmail itself
          subject: expiredSubscriptionTemplateEmail.subject,
          html: expiredSubscriptionTemplateEmail,
        });
      }

      const soonToExpireSubscriptionTemplateEmail = await commonFunctions.findOne(db.emailTemplate , {condition: {name : constants.email_templates.soon_to_expire_subscription}});
      if (!soonToExpireSubscriptionTemplateEmail) throw new InternalServerError( "No template found for: " + constants.email_templates.soon_to_expire_subscription);

      soonToBeExpiredSubscriptionSubscribers.forEach(subscriberInfo => {
        enqueueEmail({
          to: [subscriberInfo.subscriber.email],
          subject: `${soonToExpireSubscriptionTemplateEmail.subject} ${subscriberInfo.expiresIn}`,
          html: populateTemplate({ templateString: soonToExpireSubscriptionTemplateEmail, data: subscriberInfo.subscriber }),
        });
      })
      console.log( `Sent Remineders to renew the subscription to ${soonToBeExpiredSubscriptionSubscribers.length} Users`);


      // TODO: call mobile service to send notifications on mobile
      //   sendBulkMessages({messageTemplate , recievers : usersToNotify})

      // TODO: send In App Notifications
      //   sendBulkNotification({notificatioinTemplate , recievers : usersToNotify})

    } catch (error) {
      console.error("Error updating the Property Listing and Subscription Expiry :", error);
    }
  });
};
