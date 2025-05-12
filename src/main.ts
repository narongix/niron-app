'use strict'
import 'dotenv-flow/config';
import morgan from 'morgan';
import express, { Request, Response } from 'express';
import pino from 'pino';
import pinoHttp from 'pino-http';
import userRouter from './routes/user.route';
import passport from './config/passport';
import authRouter from './auth/auth.router';
import { AuthService } from './auth/auth.service';
import logger from './config/pino';

const app = express();


//parse application/json
app.use(express.json());
app.use(morgan('combined'));

// configuring pinoo-http logging middleware
// -------------------------------------------------

// 1) Create your core logger with pino-pretty filtering out pid, hostname, and time



// 2) pino-http: only emit our custom message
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


app.use(passport.initialize());

// Public routes
app.use('/auth', authRouter);

// Protected routes (all under /users require a valid JWT)
app.use('/users', AuthService.jwt, userRouter);

// coerce PORT to a number, fall back to 3000 if unset
const PORT = parseInt(process.env.PORT ?? '3000', 10);

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Service listening on port ${PORT}`);
});

