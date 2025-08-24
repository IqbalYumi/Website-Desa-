import { useState } from "react";
import Navbar from "../components/Navbar";

function FormPengaduan() {
  const [showMessage, setShowMessage] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      nama: e.target.nama.value,
      alamat: e.target.alamat.value,
      rt: e.target.rt.value,
      rw: e.target.rw.value,
      no_telepon: e.target.telepon.value,
      isi_pengaduan: e.target.isi.value,
    };

    try {
      const response = await fetch("http://localhost:5000/api/pengaduan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (data.success) {
        setShowMessage(true);
        setTimeout(() => setShowMessage(false), 3000);
        e.target.reset();
      } else {
        alert("Gagal mengirim pengaduan");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Terjadi kesalahan saat mengirim pengaduan");
    }
  };

  return (
    <div>
      <Navbar />

      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
        <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-lg">
          <h2 className="text-2xl font-bold text-blue-700 mb-6 text-center">
            Form Pengaduan Warga
          </h2>

          {showMessage && (
            <div className="mb-4 p-3 bg-green-100 text-green-800 border border-green-300 rounded">
              Pengaduan berhasil dikirim!
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <input type="text" name="nama" placeholder="Nama" className="w-full border rounded-lg px-3 py-2" required />
            <input type="text" name="alamat" placeholder="Alamat" className="w-full border rounded-lg px-3 py-2" required />
            <input type="text" name="rt" placeholder="RT" className="w-full border rounded-lg px-3 py-2" required />
            <input type="text" name="rw" placeholder="RW" className="w-full border rounded-lg px-3 py-2" required />
            <input type="text" name="telepon" placeholder="No. Telepon" className="w-full border rounded-lg px-3 py-2" required />
            <textarea name="isi" placeholder="Isi Pengaduan" className="w-full border rounded-lg px-3 py-2" rows={4} required></textarea>

            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
              Kirim Pengaduan
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default FormPengaduan;
