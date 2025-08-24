import pool from "../config/db.js";

export const createPengaduan = async (nama, alamat, isi) => {
  const result = await pool.query(
    "INSERT INTO pengaduan (nama, alamat, isi) VALUES ($1, $2, $3) RETURNING *",
    [nama, alamat, isi]
  );
  return result.rows[0];
};

export const getAllPengaduan = async () => {
  const result = await pool.query("SELECT * FROM pengaduan ORDER BY id DESC");
  return result.rows;
};
