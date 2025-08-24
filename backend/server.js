import express from "express";
import cors from "cors";
import pool from "./config/db.js"; // pastikan ini benar
import adminRoutes from "./routes/adminRoutes.js";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Route admin
app.use("/api/admin", adminRoutes);

// Route untuk pengaduan
app.post("/api/pengaduan", async (req, res) => {
  const { nama, alamat, rt, rw, no_telepon, isi_pengaduan } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO pengaduan (nama, alamat, rt, rw, no_telepon, isi_pengaduan) 
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [nama, alamat, rt, rw, no_telepon, isi_pengaduan]
    );
    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

// Route GET semua pengaduan
app.get("/api/pengaduan", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM pengaduan ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
