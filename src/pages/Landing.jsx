import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import JobCard from "../components/JobCard";
import { ThemeContext } from "../context/ThemeContext";

function Landing() {
    const {theme}=useContext(ThemeContext);
    const navigate = useNavigate();

    // State for featured jobs
    const [featuredJobs, setFeaturedJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    // Simulate fetching data from API
    useEffect(() => {
        setLoading(true);

        // Simulate API delay
        const timer = setTimeout(() => {
            const jobsData = [
                {
                    id: 1,
                    title: "Frontend Developer5",
                    company: "TechCorp",
                    location: "Gurgaon",
                    salary: "₹40,000 - ₹60,000",
                },
                {
                    id: 2,
                    title: "Backend Developer",
                    company: "CodeWorks",
                    location: "Pune",
                    salary: "₹45,000 - ₹70,000",
                },
                {
                    id: 3,
                    title: "Fullstack Developer",
                    company: "InnovateX",
                    location: "Bangalore",
                    salary: "₹50,000 - ₹80,000",
                },
            ];

            setFeaturedJobs(jobsData);
            setLoading(false);
        }, 5000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <div className={`px-6 py-8 ${theme === "light" ? "bg-white text-black" : "bg-gray-900 text-white"}`}>
            {/* Hero Section */}
            <section className="text-center mb-12">
                <h1 className="text-4xl font-bold mb-4">
                    Find Your Dream Job Today
                </h1>
                <p className="text-gray-600 mb-6">
                    Browse thousands of jobs from top companies.
                </p>
                <button
                    onClick={() => navigate("/jobs")}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded"
                >
                    Browse Jobs
                </button>
            </section>

            {/* Featured Jobs */}
            <section>
                <h2 className="text-2xl font-bold mb-6">Featured Jobs</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {loading
                        ? // Skeleton Loader
                        Array(3)
                            .fill(0)
                            .map((_, index) => (
                                <div
                                    key={index}
                                    className="border p-4 rounded shadow animate-pulse"
                                >
                                    <div className="h-6 bg-gray-300 mb-2 rounded w-3/4"></div>
                                    <div className="h-4 bg-gray-300 mb-1 rounded w-1/2"></div>
                                    <div className="h-4 bg-gray-300 rounded w-1/3"></div>
                                    <div className="h-8 bg-gray-200 mt-4 rounded w-full"></div>
                                </div>
                            ))
                        : // Render JobCard
                        featuredJobs.map((job) => (
                            <JobCard key={job.id} job={job} />
                        ))}
                </div>
            </section>
        </div>
    );
}

export default Landing;