
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = () => {
      setIsLoggedIn(!!localStorage.getItem("token"));
    };

    window.addEventListener("authChanged", checkAuth);

    return () => {
      window.removeEventListener("authChanged", checkAuth);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");

    setIsLoggedIn(false);

    window.dispatchEvent(new Event("authChanged"));

    navigate("/");
  };

  return (
    <nav className="navbar">

      <h2 className="logo">
        <span className="span">Asus</span> LapZone
      </h2>

      <div className="nav-links">

        <Link to="/">Home</Link>

        <Link to="/laptops">Laptops</Link>

        <Link to="/about">About us</Link>

        <Link to="/contact">Contact us</Link>

        {!isLoggedIn ? (
          <>
            <Link to="/sign">Sign Up</Link>
            <Link to="/login">Login</Link>
          </>
        ) : (
          <button onClick={handleLogout}>
            Logout
          </button>
        )}

      </div>

    </nav>
  );
}

export default Navbar;
