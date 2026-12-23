function errorHandler(err, req, res, next) {
  console.error(err.stack || err.message);

  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Invalid JSON syntax in request body'
    });
  }

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    error: statusCode === 500 ? 'Internal Server Error' : err.name || 'Error',
    message: statusCode === 500 ? 'An unexpected error occurred' : err.message
  });
}

module.exports = errorHandler;