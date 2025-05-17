//main.ts
'use strict'
import 'dotenv-flow/config';
import morgan from 'morgan';
import express, { Request, Response } from 'express';
import pino from 'pino';
import pinoHttp from 'pino-http';
import userRouter from './user/routes/user.internal.route';
import userPublicRoute from './user/routes/user.public.route';
import passport from './config/passport';
import authRouter from './authentication/auth.route';
import logger from './config/pino';
import cors from 'cors';




const app = express();
app.use(cors());

//parse application/json
app.use(express.json());

//Logging
// -------------------------
app.use(morgan('combined'));

// app.use(pinoHttp({
//     logger: logger,
//     genReqId: (req, res) => {
//         return req.id;
//     },
//     customAttributeKeys: {
//         req: 'request',
//         res: 'response',
//         err: 'error',
//         reqId: 'requestId',
//         responseTime: 'responseTime'
//     },
//     customProps: (req:any, res:any) => {
//         return {
//             userId: req.user?.id,
//             userRole: req.user?.roles
//         };
//     }
// }));

// Security
// -------------------------
app.use(passport.initialize());
// Public routes
app.use('/auth', authRouter);
app.use('/public', userPublicRoute);
// Protected routes (all under /users require a valid JWT)
app.use('/users', userRouter); // , AuthService.jwt






// coerce PORT to a number, fall back to 3000 if unset
const PORT = parseInt(process.env.PORT ?? '3000', 10);

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Service listening on port ${PORT}`);
});

