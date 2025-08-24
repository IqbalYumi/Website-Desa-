import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-700 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <div className="text-2xl font-bold">Pengaduan Desa</div>

      <div className="flex space-x-6">
        <Link to="/" className="hover:text-gray-200">Beranda</Link>
        <Link to="/form" className="hover:text-gray-200">Form Pengaduan</Link>
        <Link to="/login" className="hover:text-gray-200 font-semibold">Login Admin</Link>
      </div>
    </nav>
  );
}

export default Navbar;
