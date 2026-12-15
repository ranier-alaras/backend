import pool from "../config/db.js";

export const fetchAllBooks = async () => {
    const [rows] = await pool.execute(
        "SELECT id, name, author FROM book ORDER BY id"
    );

    return rows;
};

export const fetchBookById = async (id) => {
    const [rows] = await pool.execute(
        "SELECT id, name, author FROM book WHERE id = ? LIMIT 1",
        [id]
    );

    return rows[0] || null;
};