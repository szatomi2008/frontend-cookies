import mysql from "mysql2/promise";

const pool = mysql.createPool({
    host: process.env.DB_HOST || "127.0.0.1",
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "cookie_sessions",
    timezone: "Z",
});

export async function list() {
    const [rows] = await pool.query(
        "SELECT name, value, expires FROM sessions WHERE expires > ? ORDER BY name",
        [new Date()]
    );
    return rows;
}

export async function set(name, value, expires) {
    await pool.query(
        `INSERT INTO sessions (name, value, expires) VALUES (?, ?, ?)
         ON DUPLICATE KEY UPDATE value = VALUES(value), expires = VALUES(expires)`,
        [name, value, expires]
    );
}

export async function remove(name) {
    await pool.query("DELETE FROM sessions WHERE name = ?", [name]);
}

export async function clear() {
    await pool.query("DELETE FROM sessions");
}
