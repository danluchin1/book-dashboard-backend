import pool from "config/db";

export const createUserOrUpdate = async (firebaseUid: string, email: string) => {
    const query = `
        INSTERT INTO users (firebase_uid, email, role_id)
        VALUES ($1, $2, 1)
        ON CONFLICT (firebase_uid)
        DO UPDATE SET email = EXCLUDED.email
        RETURNING *;
    `;

    const values = [firebaseUid, email];
    const result = await pool.query(query, values);
    return result.rows[0];
}