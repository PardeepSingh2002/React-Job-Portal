import { useState, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import PostJobForm from "../components/PostJobForm";

function Dashboard() {
    const { theme } = useContext(ThemeContext);
    const [showForm, setShowForm] = useState(false);

    return (
        <div
            className={`p-8 min-h-screen ${theme === "light" ? "bg-white text-black" : "bg-gray-900 text-white"
                }`}
        >
            <h1 className="text-3xl font-bold mb-6">Recruiter Dashboard</h1>

            {!showForm && (
                <button
                    onClick={() => setShowForm(true)}
                    className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
                >
                    Post a Job
                </button>
            )}

            {showForm && <PostJobForm />}
        </div>
    );
}

export default Dashboard;