import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <Navbar />

      <section className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
        <h1 className="text-4xl font-bold text-blue-700 mb-4">
          Selamat Datang di Sistem Pengaduan Desa
        </h1>
        <p className="text-gray-600 text-center text-lg max-w-xl">
          Website ini dibuat untuk mempermudah warga menyampaikan laporan
          dan pengaduan kepada pihak desa dengan cepat dan transparan.
        </p>

        <Link to="/form">
          <button className="mt-6 px-6 py-2 bg-blue-600 text-white font-medium rounded-lg shadow-md hover:bg-blue-700 transition">
            Buat Pengaduan
          </button>
        </Link>
      </section>
    </div>
  );
}

export default Home;
