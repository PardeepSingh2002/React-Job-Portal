import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import { AuthContext } from "../context/AuthContext";

function Login() {
    const { theme } = useContext(ThemeContext);
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("seeker");
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({ email: "", password: "" });

    // Auto-redirect if already logged in
    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user"));

        if (user) {
            if (user.role === "seeker") {
                navigate("/jobs");
            } else {
                navigate("/dashboard");
            }
        }
    }, [navigate]);

    const validate = () => {
        let valid = true;
        const errs = { email: "", password: "" };

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            errs.email = "Invalid email format";
            valid = false;
        }

        if (password.length < 6) {
            errs.password = "Password must be at least 6 characters";
            valid = false;
        }

        setErrors(errs);
        return valid;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;

        const user = { email, role };
        login(user);
       
        if (role === "seeker") navigate("/jobs");
        else if (role === "recruiter") navigate("/dashboard");
    };

    return (
        <div
            className={`min-h-screen flex items-center justify-center px-6 ${theme === "light" ? "bg-white text-black" : "bg-gray-900 text-white"
                }`}
        >
            <form
                onSubmit={handleSubmit}
                className={`w-full max-w-md p-6 rounded shadow-md ${theme === "light" ? "bg-gray-100" : "bg-gray-800"
                    }`}
            >
                <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

                {/* Email */}
                <label className="block mb-2 font-semibold">Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full p-2 mb-1 border rounded"
                />
                {errors.email && <p className="text-red-500 mb-2 text-sm">{errors.email}</p>}

                {/* Password */}
                <label className="block mb-2 font-semibold">Password</label>
                <div className="relative">
                    <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="w-full p-2 mb-1 border rounded"
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-2 top-2 text-gray-500 hover:text-gray-700"
                    >
                        {showPassword ? "Hide" : "Show"}
                    </button>
                </div>
                {errors.password && <p className="text-red-500 mb-2 text-sm">{errors.password}</p>}

                {/* Role */}
                <label className="block mb-2 font-semibold">Role</label>
                <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full p-2 mb-6 border rounded"
                >
                    <option value="seeker">Job Seeker</option>
                    <option value="recruiter">Recruiter</option>
                </select>

                {/* Submit */}
                <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded font-semibold"
                >
                    Login
                </button>
            </form>
        </div>
    );
}

export default Login;