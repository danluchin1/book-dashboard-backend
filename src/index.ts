import express from 'express';
import http from 'http';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import compression from 'compression';
import cors from 'cors';
import dotenv from 'dotenv';

import pool from './config/db';

dotenv.config();

const port = process.env.PORT || 8000;

const app = express();

app.use(cors({
    credentials: true,
}));

app.use(compression());
app.use(cookieParser());
app.use(bodyParser.json());

app.get('/db-test', async (req, res) => {
    try{
        const result = await pool.query('SELECT NOW()');
        res.json({ message: 'Connected!', time: result.rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).send('Database connection failed!');
    }
});

const server = http.createServer(app);

server.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}/`);
});