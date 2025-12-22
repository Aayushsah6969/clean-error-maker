// index.js

const HttpError = require("./errors");

const badRequest = (message = "Bad Request", data = null) =>
  new HttpError(400, message, "BAD_REQUEST", data);

const unauthorized = (message = "Unauthorized") =>
  new HttpError(401, message, "UNAUTHORIZED");

const forbidden = (message = "Forbidden") =>
  new HttpError(403, message, "FORBIDDEN");

const notFound = (message = "Resource Not Found") =>
  new HttpError(404, message, "NOT_FOUND");

const conflict = (message = "Conflict", data = null) =>
  new HttpError(409, message, "CONFLICT", data);

const internal = (message = "Internal Server Error") =>
  new HttpError(500, message, "INTERNAL_ERROR");

module.exports = {
  HttpError,
  badRequest,
  unauthorized,
  forbidden,
  notFound,
  conflict,
  internal,
};
