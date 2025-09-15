require("dotenv").config();

module.exports = {
  PORT: process.env.PORT,
  CRON:process.env.SUBSCRIPTION_PROPERTY_CRON || "0 0 * * *",

  JWT: {
    SECRET: process.env.JWT_SECRET || "qwertyuiopasdfghjklzxcvbnm",
    EXPIRES_IN: process.env.JWT_EXPIRES_IN || "12h",
    ALGORITH: process.env.JWT_ALGORITHM || "HS256",
  },

  OTP_VALID_TIME_MINUTES: parseInt(process.env.OTP_VALID_TIME_MINUTES) || 5,
  SALT_ROUNDS: parseInt(process.env.SALT_ROUNDS),

  FILE: {
    ALLOWED_FILE_TYPES: [".png", ".jpg", ".jpeg", ".pdf"],
    MAX_ALLOWED_FILE_SIZE: parseInt(process.env.MAX_ALLOWED_FILE_SIZE) || 2,
  },

  EMAIL: {
    SUBJECT: {
      VERIFY: "Verify Email",
      SUBSCRIPTION: {
        EXPIRED: "Your Subscription Is Expired",
        SOON_TO_EXPIRE: (duration) =>
          `Your Subscription Expires In ${duration}`,
      },
    },
    USER: process.env.EMAIL_USER,
    PASSWORD: process.env.EMAIL_PASSWORD,
    HOST: process.env.EMAIL_HOST,
    PORT: 587,
    ISSECURE: false,
  },

  email_templates: {
    expired_subscription: "EXPIRED_SUBSCRIPTION_EMAIL",
    soon_to_expire_subscription: "SOON_TO_EXPIRE_SUBSCRIPTION",
  },

  ACTION_TYPES: {
    VERIFY: {
      EMAIL: "EMAIL_VERIFICATION",
      MOBILE: "MOBILE_VERIFICATION",
    },
    PASSWORD: {
      FORGOT: "FORGOT_PASSWORD",
      RESET: "RESET_PASSWORD",
    },
  },
  HOOK_INSTANCES: {
    BEFORE_VALIDATE: "beforeValidate",
    AFTER_VALIDATE: "afterValidate",
    BEFORE_CREATE: "beforeCreate",
    AFTER_CREATE: "afterCreate",
    BEFORE_DESTROY: "beforeDestroy",
    AFTER_DESTROY: "afterDestroy",
    BEFORE_UPDATE: "beforeUpdate",
    AFTER_UPDATE: "afterUpdate",
    BEFORE_SAVE: "beforeSave",
    AFTER_SAVE: "afterSave",
    BEFORE_BULK_CREATE: "beforeBulkCreate",
    AFTER_BULK_CREATE: "afterBulkCreate",
    BEFORE_BULK_UPDATE: "beforeBulkUpdate",
    AFTER_BULK_UPDATE: "afterBulkUpdate",
    BEFORE_BULK_DESTROY: "beforeBulkDestroy",
    AFTER_BULK_DESTROY: "afterBulkDestroy",
    BEFORE_FIND: "beforeFind",
    AFTER_FIND: "afterFind",
    BEFORE_COUNT: "beforeCount",
    BEFORE_SYNC: "beforeSync",
    AFTER_SYNC: "afterSync",
    BEFORE_DEFINE: "beforeDefine",
    AFTER_DEFINE: "afterDefine",
    BEFORE_UPSERT: "beforeUpsert",
    AFTER_UPSERT: "afterUpsert",
  },

  APP_CONFIG: {
    MAX_ALLOWED_FILE_SIZE: "MAX_ALLOWED_FILE_SIZE",
    OTP_VALID_TIME: "OTP_VALID_TIME",
    ALLOWED_FILE_TYPES: "ALLOWED_FILE_TYPE",
  },

  enviroments: {
    development: "DEVELOPMENT",
    test: "TEST",
    production: "PRODUCTION",
  },

  db_sync_options: {
    /**
     * NONE
     * Do not automatically synchronize the database schema.
     *
     * Recommended for production — Only Creates the tables if they don't exists already
     */
    none: "NONE",

    /**
     * FORCE
     * Drops ALL existing tables and recreates them from the models.
     *
     * Use only for:
     * - Development when starting fresh
     * - Test environments where data persistence is not needed
     *
     * DANGER: This WILL delete all existing data in the database.
     */
    force: "FORCE",

    /**
     * ALTER
     * Alters existing tables to match models without dropping them.
     *
     * This tries to preserve existing data while updating the schema.
     * Still risky in production because:
     * - Sequelize might rename or remove columns if model definitions change
     * - Complex changes (indexes, constraints) may not be handled correctly
     */
    alter: "ALTER",
  },

  db_dialects: {
    /**
     * PostgreSQL
     *
     * Most reliable for production workloads.
     * Supports advanced features like JSONB, array types, and strong ACID compliance.
     */
    postgres: "postgres",

    /**
     * MySQL
     *
     * Widely used, lightweight, and fast for read-heavy applications.
     * Limited JSON support compared to Postgres.
     */
    mysql: "mysql",

    /**
     * MariaDB
     *
     * Community-driven MySQL fork with additional features.
     * Usually a drop-in replacement for MySQL.
     */
    mariadb: "mariadb",

    /**
     * Microsoft SQL Server
     *
     * Enterprise-grade RDBMS.
     * Requires `tedious` npm package.
     */
    mssql: "mssql",
  },

  BulkMailBatchSize: 10,
  BulkMailBufferInterval: 3000, // minimum of 2 seconds are reuired for reconnection of smtp
};
