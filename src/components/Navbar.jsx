import { Link, useNavigate } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {
    const { theme, toggleTheme } = useContext(ThemeContext);
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [dropdownOpen, setDropdownOpen] = useState(false);

    // Check localStorage for logged-in user
    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem("user"));
        if (storedUser) setUser(storedUser);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("user");
        setUser(null);
        navigate("/login");
    };

    return (
        <nav
            className={`px-6 py-4 flex justify-between items-center ${theme === "light" ? "bg-white text-black" : "bg-black text-white"
                }`}
        >
            <Link to="/" className="text-xl font-bold">
                JobPortal
            </Link>

            <div className="space-x-4 flex items-center relative">
                <Link to="/jobs" className="hover:text-gray-400">
                    Jobs
                </Link>

                {!user ? (
                    // Show Login button if not logged in
                    <Link to="/login" className="hover:text-gray-400">
                        Login
                    </Link>
                ) : (
                    // Show profile icon if logged in
                    <div className="relative">
                        <button
                            onClick={() => setDropdownOpen(!dropdownOpen)}
                            className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold"
                        >
                            {user.role === "seeker" ? "S" : "R"}
                        </button>

                        {dropdownOpen && (
                            <div
                                className={`absolute right-0 mt-2 w-40 bg-white text-black rounded shadow-lg z-10 ${theme === "dark" ? "bg-gray-800 text-white" : "bg-white text-black"
                                    }`}
                            >
                                <p className="px-4 py-2 border-b">
                                    {user.email}
                                    <br />
                                    <span className="text-sm font-semibold">
                                        {user.role === "seeker" ? "Job Seeker" : "Recruiter"}
                                    </span>
                                </p>
                                <button
                                    onClick={handleLogout}
                                    className="w-full text-left px-4 py-2 hover:bg-gray-200 dark:hover:bg-gray-700"
                                >
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                )}

                {/* Theme Toggle */}
                <button
                    onClick={toggleTheme}
                    className={`px-3 py-1 rounded border ${theme === "light" ? "border-black" : "border-white"
                        }`}
                >
                    {theme === "light" ? "Dark" : "Light"}
                </button>
            </div>
        </nav>
    );
}

export default Navbar;