const jwt = require("jsonwebtoken");
const SECRET = "supersecret";

function generateToken(userId) {
  return jwt.sign({ userId }, SECRET, { expiresIn: "7d" });
}

function getUserId(token) {
  try {
    const decoded = jwt.verify(token, SECRET);
    return decoded.userId;
  } catch (err) {
    return null;
  }
}

module.exports = { generateToken, getUserId };
