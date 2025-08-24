import { createPengaduan, getAllPengaduan } from "../models/pengaduanModel.js";

export const tambahPengaduan = async (req, res) => {
  const { nama, alamat, isi } = req.body;
  if (!nama || !alamat || !isi) {
    return res.status(400).json({ message: "Data tidak lengkap" });
  }

  try {
    const pengaduan = await createPengaduan(nama, alamat, isi);
    res.status(201).json({ message: "Pengaduan berhasil dikirim", pengaduan });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal menyimpan pengaduan" });
  }
};

export const ambilPengaduan = async (req, res) => {
  try {
    const data = await getAllPengaduan();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal mengambil data pengaduan" });
  }
};
