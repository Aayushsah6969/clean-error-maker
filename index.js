// index.js

const HttpError = require("./errors");

const errors = {
  badRequest: (msg = "Bad Request", data) =>
    new HttpError(400, msg, "BAD_REQUEST", data),

  unauthorized: (msg = "Unauthorized") =>
    new HttpError(401, msg, "UNAUTHORIZED"),

  forbidden: (msg = "Forbidden") =>
    new HttpError(403, msg, "FORBIDDEN"),

  notFound: (msg = "Resource Not Found") =>
    new HttpError(404, msg, "NOT_FOUND"),

  conflict: (msg = "Conflict", data) =>
    new HttpError(409, msg, "CONFLICT", data),

  internal: (msg = "Internal Server Error") =>
    new HttpError(500, msg, "INTERNAL_ERROR"),
};

module.exports = {
  HttpError,
  ...errors,
};
