import pool from "../config/db.js";

export const findAdminByUsername = async (username) => {
  const result = await pool.query("SELECT * FROM admin WHERE username = $1", [username]);
  return result.rows[0];
};
