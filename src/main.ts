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
import { AuthService } from './authentication/auth.service';
import logger from './config/pino';
import cors from 'cors';


const app = express();
app.use(cors());

//parse application/json
app.use(express.json());




// Security
// -------------------------
app.use(passport.initialize());
// Public routes
app.use('/auth', authRouter);
app.use('/public', userPublicRoute);
// Protected routes (all under /users require a valid JWT)
app.use('/users', userRouter); // , AuthService.jwt



//Logging
// -------------------------
app.use(morgan('combined'));
app.use(pinoHttp({
    logger,
    serializers: {
        // don’t include req/res objects
        req: () => undefined,
        res: () => undefined,
    },
    customSuccessMessage: (req, res) => {

        return `${req.method} ${req.url} -> ${res.statusCode}`;
    },
    customErrorMessage: (req, res, err) =>
        `${req.method} ${req.url} X ${err.message}`
}));

// coerce PORT to a number, fall back to 3000 if unset
const PORT = parseInt(process.env.PORT ?? '3000', 10);

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Service listening on port ${PORT}`);
});

