// errors.js

class HttpError extends Error {
  constructor(status = 500, message = "Something went wrong", code = null, data = null) {
    super(message);

    this.name = "HttpError";
    this.status = status;
    this.code = code;
    this.success = false;
    this.timestamp = new Date().toISOString();

    if (data) {
      this.data = data;
    }

    Error.captureStackTrace(this, this.constructor);
  }

  toJSON({ includeStack = false } = {}) {
    const error = {
      success: this.success,
      status: this.status,
      message: this.message,
      timestamp: this.timestamp,
    };

    if (this.code) error.code = this.code;
    if (this.data) error.data = this.data;
    if (includeStack) error.stack = this.stack;

    return error;
  }
}

module.exports = HttpError;
