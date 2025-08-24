import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "pengaduan_desa",
  password: "admin123",  // <-- ganti sesuai password kamu
  port: 5432,
});

export default pool;
