import pool from "../config/db.js";

export const insert = async (name, email, password) => {
    const [result] = await pool.execute(
        "INSERT INTO `user` (name, email, password) VALUES (?, ?, ?)",
        [name, email, password]
    );

    return result.insertId;
};

export const findUserByEmail = async (email) => {
    const [rows] = await pool.execute(
        "SELECT id, name, email, password FROM `user` WHERE email = ? LIMIT 1",
        [email]
    );

    return rows[0] || null;
};