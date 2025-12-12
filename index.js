// clean-error-maker

function httpError(status = 500, message = "Something went wrong", data = null) {
  const error = new Error(message);

  error.status = status;
  error.success = false;
  error.timestamp = new Date().toISOString();

  if (data) {
    error.data = data;
  }

  return error;
}

export default { httpError };
