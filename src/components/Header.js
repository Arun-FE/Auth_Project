import { useNavigate, Link } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav
      style={{ padding: 20, display: "flex", justifyContent: "space-between" }}
    >
      <div>
        <Link to="/">Home</Link> | <Link to="/dashboard">Dashboard</Link>
      </div>

      <button onClick={logout}>Logout</button>
    </nav>
  );
};

export default Header;
