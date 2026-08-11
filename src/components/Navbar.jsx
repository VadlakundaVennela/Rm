import { Link } from "react-router-dom";

function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <nav className="navbar">

      <div className="navbar-brand">
        <Link to="/">
          🍽️ Restaurant Management
        </Link>
      </div>

      <div className="navbar-links">
        <Link to="/">Home</Link>

        <Link to="/menu">Menu</Link>

        <Link to="/favorites">Favorites</Link>

        {user ? (
          <>
            <span>
              Welcome, {user.name || user.email}
            </span>

            <Link to="/logout">
              Logout
            </Link>
          </>
        ) : (
          <>
            <Link to="/login">
              Login
            </Link>

            <Link to="/signup">
              Signup
            </Link>
          </>
        )}
      </div>

    </nav>
  );
}

export default Navbar;