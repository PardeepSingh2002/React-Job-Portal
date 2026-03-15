import { Link, useNavigate } from "react-router-dom";
import { useContext, useState, useRef } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { AuthContext } from "../context/AuthContext";
import ProfileMenu from "./ProfileMenu";

function Navbar() {

    const { theme, toggleTheme } = useContext(ThemeContext);
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const [dropdownOpen, setDropdownOpen] = useState(false);
    console.log("dropdownOpen:", dropdownOpen);
    const dropdownRef = useRef(null);
    console.log("Navbar user:", user);

    const handleLogout = () => {
        logout();
        navigate("/login");
        setDropdownOpen(false);
    };

    return (
        <nav className={`px-6 py-4 flex justify-between items-center ${theme === "light"
                ? "bg-white text-black"
                : "bg-gray-900 text-white"
            }`}>

            <Link to="/" className="text-xl font-bold">
                JobPortal
            </Link>

            <div className="flex items-center space-x-6">

                <Link to="/jobs">Jobs</Link>

                {!user ? (
                    <Link to="/login">Login</Link>
                ) : (
                    <ProfileMenu
                        user={user}
                        dropdownOpen={dropdownOpen}
                        setDropdownOpen={setDropdownOpen}
                        dropdownRef={dropdownRef}
                        handleLogout={handleLogout}
                        theme={theme}
                    />
                )}

                <button
                    onClick={toggleTheme}
                    className={`px-3 py-1 rounded border ${theme === "light"
                            ? "border-black"
                            : "border-white"
                        }`}
                >
                    {theme === "light" ? "Dark" : "Light"}
                </button>

            </div>
        </nav>
    );
}

export default Navbar;