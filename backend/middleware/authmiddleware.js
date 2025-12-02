const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      // Extract token
      token = req.headers.authorization.split(" ")[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach user to request (excluding password)
      req.profileUser = await User.findById(decoded.user.id).select("-password");
      console.log(req.profileUser,"user on protect")
      next(); // continue to the route
    } catch (error) {
      console.error("❌ Token verification failed:", error);
      res.status(401).json({ message: "Not authorized, invalid token" });
    }
  }

  if (!token) {
    res.status(401).json({ message: "Not authorized, no token provided" });
  }
};

// Middleware to check if the user is an admin
const admin = (req, res, next) => {
  try {
    // req.profileUser must exist (set by protect middleware)
    if (req.profileUser && req.profileUser.role==="admin" ) {
      next();
    } else {
      res.status(403).json({ message: "Access denied: Admins only" });
    }
  } catch (error) {
    console.error("Admin check error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


module.exports = {protect,admin};
