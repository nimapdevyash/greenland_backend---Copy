const commonFunctions = require("../../utils/commonFunctions");
const {
  subscription_status_enums,
  subscription_plan_type,
} = require("../../utils/enums");

module.exports = async (req, res, next) => {
  let type;
  if (req.route.path.include("property")) {
    type = subscription_plan_type.seller;
  } else {
    type = subscription_plan_type.serviceProvider;
  }
  const isValidSubscription = await commonFunctions.findOne(db.subscription, {
    condition: {
      subscriberId: req.userData.id,
      status: subscription_status_enums.active,
    },
    include: [
      {
        model: db.subscriptionPlan,
        as: "subscriptionPlan",
        where: {
          type,
        },
      },
    ],
  });
  commonFunctions.dataNotFound({
    data: isValidSubscription,
    message: "Invalid Subscription",
  });
  next();
};
