// // import { Request, Response, NextFunction } from 'express';
// import jwt from 'jsonwebtoken';
// import { RequestHandler } from 'express';


// // Ensure the JWT secret is defined at startup
// const JWT_SECRET = process.env.JWT_SECRET;


// // Ensure the JWT secret is defined at startup
// if (!JWT_SECRET) {
//   throw new Error('Missing JWT_SECRET environment variable');
// }

// /**
//  * JWT payload shape after verification
//  */
// export interface AuthJwtPayload {
//   userId: number;
//   // add other fields if needed (e.g. roles, email)
// }

// /**
//  * Extend Express Request to include authenticated user info
//  */
// export interface AuthenticatedRequest {
//   user?: AuthJwtPayload;
// }

// /**
//  * Express middleware to enforce Bearer token authentication.
//  * Returns 401 if header is missing/invalid or token verification fails.
//  */
// export const authMiddleware: RequestHandler = (req, res, next) => {
//   const authHeader = req.headers.authorization;
//   if (!authHeader?.startsWith('Bearer ')) {
//     res.status(401).json({ message: 'Missing or invalid Authorization header' });
//     return;
//   }

//   const token = authHeader.split(' ')[1];
//   try {
//     // Verify token and assert payload type
//     const payload = jwt.verify(token, JWT_SECRET!) as AuthJwtPayload;
//     // Attach user info to request
//     (req as AuthenticatedRequest).user = payload;
//     next();
//   } catch (err) {
//     res.status(401).json({ message: 'Invalid or expired token' });
//   }
// };
