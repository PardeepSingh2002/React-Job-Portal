import { useState, useEffect, useContext } from "react";
import JobCard from "../components/JobCard";
import { ThemeContext } from "../context/ThemeContext";
import { defaultJobs } from "../Data/JobData";

function Jobs() {

    const { theme } = useContext(ThemeContext);

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    const [searchTerm, setSearchTerm] = useState("");
    const [locationFilter, setLocationFilter] = useState("");

    // Load jobs
    useEffect(() => {

        setLoading(true);

        const timer = setTimeout(() => {

            // recruiter jobs
            const recruiterJobs =
                JSON.parse(localStorage.getItem("postedJobs")) || [];

            // combine jobs
            const allJobs = [...defaultJobs, ...recruiterJobs];

            let filtered = allJobs;

            // search filter
            if (searchTerm) {
                filtered = filtered.filter(
                    (job) =>
                        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        job.company.toLowerCase().includes(searchTerm.toLowerCase())
                );
            }

            // location filter
            if (locationFilter) {
                filtered = filtered.filter(
                    (job) =>
                        job.location.toLowerCase() === locationFilter.toLowerCase()
                );
            }

            setJobs(filtered);
            setLoading(false);

        }, 800);

        return () => clearTimeout(timer);

    }, [searchTerm, locationFilter]);


    // combine again for locations dropdown
    const recruiterJobs =
        JSON.parse(localStorage.getItem("postedJobs")) || [];

    const allJobsCombined = [...defaultJobs, ...recruiterJobs];

    const locations = [...new Set(allJobsCombined.map((job) => job.location))];


    return (
        <div className={`px-6 py-8 ${theme === "light" ? "bg-white text-black" : "bg-gray-900 text-white"}`}>

            <h1 className="text-3xl font-bold mb-6">All Jobs</h1>

            {/* Search + Filter */}

            <div className="flex flex-col md:flex-row gap-4 mb-8">

                <input
                    type="text"
                    placeholder="Search by title or company..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="border p-2 rounded flex-1 text-black"
                />

                <select
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                    className="border p-2 rounded text-black"
                >
                    <option value="">All Locations</option>

                    {locations.map((loc) => (
                        <option key={loc} value={loc}>
                            {loc}
                        </option>
                    ))}

                </select>

            </div>


            {/* Jobs Grid */}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {loading ? (

                    Array(6)
                        .fill(0)
                        .map((_, index) => (

                            <div key={index} className="border p-4 rounded shadow animate-pulse">

                                <div className="h-6 bg-gray-300 mb-2 rounded w-3/4"></div>
                                <div className="h-4 bg-gray-300 mb-1 rounded w-1/2"></div>
                                <div className="h-4 bg-gray-300 rounded w-1/3"></div>
                                <div className="h-8 bg-gray-200 mt-4 rounded w-full"></div>

                            </div>

                        ))

                ) : jobs.length === 0 ? (

                    <p className="text-gray-500 col-span-full">
                        No jobs found.
                    </p>

                ) : (

                    jobs.map((job) => (
                        <JobCard key={job.id} job={job} />
                    ))

                )}

            </div>

        </div>
    );
}

export default Jobs;