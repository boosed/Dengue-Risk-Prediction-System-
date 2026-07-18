import { Link, Outlet, useNavigate } from 'react-router-dom';

export default function Layout() {
  const navigate = useNavigate();

  function handleLogout() {
    navigate('/');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <span className="font-semibold">Dengue Alert System</span>
          <Link to="/dashboard" className="text-sm text-gray-600 hover:text-blue-600">Dashboard</Link>
          <Link to="/contacts" className="text-sm text-gray-600 hover:text-blue-600">Contacts</Link>
        </div>
        <button onClick={handleLogout} className="text-sm text-gray-500 hover:text-red-600">
          Logout
        </button>
      </nav>
      <Outlet />
    </div>
  );
}