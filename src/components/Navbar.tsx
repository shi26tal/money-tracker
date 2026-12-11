import { useNavigate } from "react-router-dom";
import logo from "../assets/leaf.png";
import Button from "./Button";
import { useAuth } from "../context/AuthContext";
import { logout } from "../services/authService";

const Navbar = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <nav className="bg-white flex flex-wrap justify-between p-3.5 px-4 md:px-8 border-b border-border items-center">
      {/* logo and text */}
      <div
        className="flex items-center gap-2 p-1 cursor-pointer"
        onClick={() => navigate("/")}
      >
        <img src={logo} alt="Logo" className="bg-white" />
        <h1 className="text-lg md:text-xl font-bold text-primary">
          LeafLedger
        </h1>
      </div>

      <div className="hidden md:flex flex-wrap gap-4 lg:gap-6 text-xs lg:text-sm text-text-secondary">
        <span>Features</span>
        <span>Transactions</span>
        <span>Budget planner</span>
        <span>Cashflow & savings</span>
      </div>

      <div className="flex gap-2">
        {user ? (
          <Button label="Log out" variant="outline" onClick={handleLogout} />
        ) : (
          <Button
            label="Log in"
            variant="outline"
            onClick={() => navigate("/login")}
          />
        )}
        <Button
          label="Open dashboard"
          variant="primary"
          onClick={() => navigate("/dashboard")}
        />
      </div>
    </nav>
  );
};

export default Navbar;
