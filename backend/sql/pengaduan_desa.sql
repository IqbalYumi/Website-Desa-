-- Membuat database (jika belum ada)
CREATE DATABASE pengaduan_desa;

-- Gunakan database yang dibuat
\c pengaduan_desa;

-- Membuat tabel pengaduan
CREATE TABLE pengaduan (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    alamat VARCHAR(255) NOT NULL,
    rt VARCHAR(10) NOT NULL,
    rw VARCHAR(10) NOT NULL,
    no_telepon VARCHAR(20) NOT NULL,
    isi_pengaduan TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Contoh insert dummy data
INSERT INTO pengaduan (nama, alamat, rt, rw, no_telepon, isi_pengaduan)
VALUES 
('Budi Santoso', 'Jl. Merpati No.10', '01', '05', '081234567890', 'Lampu jalan rusak di depan rumah.'),
('Siti Aminah', 'Jl. Kenari No.7', '02', '03', '081298765432', 'Air PDAM tidak mengalir sejak kemarin.');
