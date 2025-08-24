import { findAdminByUsername } from "../models/adminModel.js";

export const loginAdmin = async (req, res) => {
  const { username, password } = req.body;
  try {
    const admin = await findAdminByUsername(username);
    if (!admin) return res.status(401).json({ success: false, message: "Username tidak ditemukan" });

    // sementara cek langsung
    if (password === admin.password) {
      return res.json({ success: true, message: "Login berhasil", adminId: admin.id });
    } else {
      return res.status(401).json({ success: false, message: "Password salah" });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
};
