// middleware.js

function errorHandler(err, req, res, next) {
  const status = err.status || 500;

  const response = err.toJSON
    ? err.toJSON({ includeStack: process.env.NODE_ENV !== "production" })
    : {
        success: false,
        status,
        message: err.message || "Internal Server Error",
      };

  res.status(status).json(response);
}

module.exports = errorHandler;
