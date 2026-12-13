
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-indigo-700 text-white px-6 py-4 flex flex-wrap justify-between items-center gap-4">
      <Link to="/" className="text-2xl font-bold">
        CampusEvents
      </Link>

      <div className="flex flex-wrap gap-5 items-center">
        <Link to="/">Home</Link>
        <Link to="/events">All Events</Link>

        {user?.role === "student" && (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/my-registrations">My Registrations</Link>
          </>
        )}

        {user?.role === "admin" && (
          <Link to="/admin">Admin Dashboard</Link>
        )}

        {!user ? (
          <Link
            to="/login"
            className="bg-white text-indigo-700 px-4 py-2 rounded-lg"
          >
            Login
          </Link>
        ) : (
          <button onClick={handleLogout}
            className="bg-red-500 px-4 py-2 rounded-lg">
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
