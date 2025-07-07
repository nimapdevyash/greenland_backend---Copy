/* eslint-disable no-unused-vars */
const createError = require("http-errors");
const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const logger = require("morgan");
const { CustomError } = require("./utils/customError");
const cors = require("cors");

const { insertIntoErrorLogger } = require("./src/middleWare/errorLogger");

const app = express();

// view engine setup
app.set("views", path.join(__dirname, "/src/", "views"));
app.set("view engine", "jade");

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
app.use(cors());

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(async function (err, req, res, next) {
  if (err.status === 500 || !(err instanceof CustomError)) {
    await insertIntoErrorLogger(
      err.message,
      err.stack,
      req.originalUrl,
      req.ip,
      req.method,
      req.headers["user-agent"],
      req.userData
    );
  }
  // set locals, only providing error in development
  res.locals.message = err.message;

  if (err instanceof CustomError) {
    return res
      .status(err.statusCode)
      .json({ statusCode: err.statusCode, error: err.message });
  }
  // render the error page
  res.status(err.status || 500).send({
    statusCode: err.statusCode,
    error: err.name,
    keyValue: JSON.stringify(err.keyValue),
    message: err.message,
  });
});

module.exports = app;
