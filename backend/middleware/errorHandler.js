// Global Error Handler Middleware
// Must be registered as the last middleware in Express (4 parameters: err, req, res, next)
const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message || "Something went wrong on the server";

  // Handle Mongoose Validation Error (HTTP 400)
  if (err.name === "ValidationError") {
    statusCode = 400;
    const errors = Object.values(err.errors).map((e) => e.message);
    message = `Validation Error: ${errors.join(", ")}`;
  }

  // Handle Mongoose CastError (Invalid ObjectId) (HTTP 400)
  if (err.name === "CastError") {
    statusCode = 400;
    message = `Invalid ID format for field '${err.path}'`;
  }

  // Handle MongoDB Duplicate Key Error (HTTP 400)
  if (err.code === 11000) {
    statusCode = 400;
    const duplicateField = Object.keys(err.keyValue || {})[0] || "field";
    message = `Duplicate value entered for ${duplicateField}. Must be unique.`;
  }

  // Send structured JSON response without exposing stack traces
  res.status(statusCode).json({
    success: false,
    message: message,
  });
};

module.exports = errorHandler;
