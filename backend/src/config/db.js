import { Pool } from "pg";
import 'dotenv/config';

const dbUrl = process.env["DATABASE_URL"];
if (!dbUrl) throw new Error("DATABASE_URL is not defined");

const pool = new Pool({
    connectionString: dbUrl,
    ssl: { rejectUnauthorized: false },
    max: 60,
    min: 10,
    idleTimeoutMillis: 60000,
    connectionTimeoutMillis: 5000,
    ssl: process.env.DATABASE_URL?.includes("sslmode=require")
        ? { rejectUnauthorized: false }
        : false,
});


pool.on("error", (err) => {
    console.error("Unexpected DB error", err);
});

export default pool;