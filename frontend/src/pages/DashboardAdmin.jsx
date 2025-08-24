// src/pages/DashboardAdmin.jsx
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

function DashboardAdmin() {
  const [pengaduan, setPengaduan] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/pengaduan")
      .then((res) => res.json())
      .then((data) => setPengaduan(data))
      .catch((err) => console.error("Error fetch pengaduan:", err));
  }, []);

  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-gray-50 px-4 py-8">
        <h2 className="text-2xl font-bold text-blue-700 mb-6 text-center">
          Dashboard Admin
        </h2>

        {pengaduan.length === 0 ? (
          <p className="text-center text-gray-600">Belum ada pengaduan.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white shadow-md rounded-lg">
              <thead>
                <tr className="bg-blue-600 text-white">
                  <th className="px-4 py-2">ID</th>
                  <th className="px-4 py-2">Nama</th>
                  <th className="px-4 py-2">Alamat</th>
                  <th className="px-4 py-2">RT</th>
                  <th className="px-4 py-2">RW</th>
                  <th className="px-4 py-2">No. Telepon</th>
                  <th className="px-4 py-2">Isi Pengaduan</th>
                  <th className="px-4 py-2">Tanggal</th>
                </tr>
              </thead>
              <tbody>
                {pengaduan.map((p) => (
                  <tr key={p.id} className="text-center border-b">
                    <td className="px-4 py-2">{p.id}</td>
                    <td className="px-4 py-2">{p.nama}</td>
                    <td className="px-4 py-2">{p.alamat}</td>
                    <td className="px-4 py-2">{p.rt}</td>
                    <td className="px-4 py-2">{p.rw}</td>
                    <td className="px-4 py-2">{p.no_telepon}</td>
                    <td className="px-4 py-2">{p.isi_pengaduan}</td>
                    <td className="px-4 py-2">{new Date(p.created_at).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default DashboardAdmin;
