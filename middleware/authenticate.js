// Protects routes using the secret key from headers
const authenticate = (req, res, next) => {
  const token = req.headers["authorization"];
  
  if (token === process.env.SECRET_KEY) {
    next(); // Token is valid
  } else {
    res.status(401).json({ message: "Unauthorized" });
  }
};

module.exports = authenticate;
