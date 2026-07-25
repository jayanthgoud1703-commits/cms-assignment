const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  const auth = req.headers.authorization;

  if (!auth) {
    return res.status(401).json({
      message: "No token"
    });
  }

  const token = auth.split(" ")[1];

  try {
    const user = jwt.verify(token, process.env.JWT_SECRET);

    req.user = user;

    next();

  } catch (err) {
    return res.status(401).json({
      message: "Invalid token"
    });
  }
};

module.exports = verifyToken;