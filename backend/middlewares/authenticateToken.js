import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

// Ensure JWT_SECRET is defined
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  console.error('FATAL ERROR: JWT_SECRET is not defined in environment variables.');
  process.exit(1); // Exit the process if the secret is missing
}

export const authenticateToken = (req, res, next) => {
  // 1. Extract the Authorization header
  const authHeader = req.headers['authorization'];
  // Expected format: "Bearer TOKEN"
  const token = authHeader && authHeader.split(' ')[1];

  // 2. Check if token exists
  if (!token) {
    // 401 Unauthorized: Client did not provide a token
    return res.status(401).json({ message: 'Access denied. No authentication token provided.' });
  }

  // 3. Verify the token
  // Use the secret key from environment variables
  jwt.verify(token, JWT_SECRET, (err, decodedPayload) => {
    // 4. Handle verification errors
    if (err) {
      // 403 Forbidden: Token is invalid (e.g., expired, malformed, incorrect signature)
      console.error('JWT Verification Error:', err.message); // Log error for debugging on server
      return res.status(403).json({ message: 'Invalid or expired authentication token.' });
    }

    // 5. Attach decoded payload to the request object
    // It's common to attach the entire decoded payload, or at least key fields
    req.user = decodedPayload; // 'user' is a common convention for the authenticated user object

    // 6. Proceed to the next middleware or route handler
    next();
  });
};