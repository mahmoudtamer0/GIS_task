import app from "./app.js";
import 'dotenv/config';
import http from "http";
import pool from "./config/db.js";
const server = http.createServer(app);


const PORT = process.env["PORT"] || 5000;

pool.connect()
    .then(client => {
        client.release();
        console.log("PostgreSQL Connected");

        server.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch(err => {
        console.error("PostgreSQL connection failed:", err);
        process.exit(1);
    });