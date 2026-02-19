import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    database: process.env.DB_DATABASE
});

pool.on('connect', () => {
    console.log("Connection pool established with PostgreSQL");
});

pool.on('error', (err) => {
    console.log("Unexpected error on idle client', err");
    process.exit(-1);
});

export default pool;