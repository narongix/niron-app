'use strict'
// require('dotenv-flow/config');
import 'dotenv-flow/config';
import morgan from 'morgan';
import express, { Request, Response } from 'express';
import pino from 'pino';
import pinoHttp from 'pino-http';
import userRouter from './routes/user.route';
import {authMiddleware} from './auth/auth.middlware';
import authRouter from './routes/auth.route';


const app = express();

//logging middleware
//if node env is development, set transport to pino-pretty, if not, there's no transport
let pinoOptions = {};
if (process.env.NODE_ENV === 'development') {
    pinoOptions = {
        transport: {
            target: 'pino-pretty',
            options: {
                colorize: true
            }
        }
    };
} // else goes here, but for now it may not be necessary
const logger = pino(pinoOptions)

//parse application/json
app.use(express.json());
app.use(morgan('combined'));
app.use(pinoHttp({ logger })); 

// Public routes:
app.use('/auth', authRouter);
// Apply bearer-token guard:
app.use(authMiddleware);


// Protected routes:
app.use('/users', userRouter);

// coerce PORT to a number, fall back to 3000 if unset
const PORT = parseInt(process.env.PORT ?? '3000', 10);

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Service listening on port ${PORT}`);
});

