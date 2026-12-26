// middleware/authorizeRole.js
export const authorizeRole = (allowedRoles) => {
  return (req, res, next) => {
    // Ensure authenticateToken has run and req.user is populated
    if (!req.user || !req.user.role) {
      return res.status(500).json({ message: 'Role information not available. Authentication middleware misconfigured.' });
    }

    const userRole = req.user.role;

    if (allowedRoles.includes(userRole)) {
      next(); // User has an allowed role, proceed
    } else {
      // 403 Forbidden: User is authenticated but does not have the necessary permissions
      return res.status(403).json({ message: 'Access denied. You do not have the required permissions.' });
    }
  };
};