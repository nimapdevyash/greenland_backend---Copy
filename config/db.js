const { Sequelize } = require("sequelize");
require("dotenv").config();

const isProd = process.env.NODE_ENV === "production";

const sequelize = new Sequelize({
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
  dialect: "postgres",
  pool: {
    max: 10,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
  retry: {
    max: 5,
  },
  define: {
    freezeTableName: true,
    underscored: true,
    timestamps: true,
    paranoid: true,
  },
  // logging: isProd ? false : (msg) => console.log(`💾 Sequelize: ${msg}`),
  logging: false,
});

// Function to test connection
const testConnection = async () => {
  try {
    console.log("🔌 Connecting to the database...");
    await sequelize.authenticate();
    console.log("✅ Connection established successfully!");
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
    process.exit(1); // Exit if DB not connected
  }
};

module.exports = { sequelize, testConnection };
