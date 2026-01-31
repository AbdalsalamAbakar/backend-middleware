// Logs the HTTP method and URL of each request
const logger = (req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next(); // Important to move to next middleware/route
};

module.exports = logger;
