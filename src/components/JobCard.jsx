import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function JobCard({ job }) {

    const navigate = useNavigate();

    const [saved, setSaved] = useState(false);

    useEffect(() => {

        const savedJobs =
            JSON.parse(localStorage.getItem("savedJobs")) || [];

        const exists = savedJobs.find((j) => j.id === job.id);

        if (exists) setSaved(true);

    }, [job.id]);


    const handleSaveJob = () => {

        let savedJobs =
            JSON.parse(localStorage.getItem("savedJobs")) || [];

        const exists = savedJobs.find((j) => j.id === job.id);

        if (exists) {

            savedJobs = savedJobs.filter((j) => j.id !== job.id);
            setSaved(false);

        } else {

            savedJobs.push(job);
            setSaved(true);

        }

        localStorage.setItem("savedJobs", JSON.stringify(savedJobs));
        console.log("Saved Jobs:", savedJobs);
    };

    return (

        <div className="relative border rounded-lg p-5 shadow hover:shadow-md transition">

            {/* Save Job Button */}
            <button
                onClick={handleSaveJob}
                className="absolute top-4 right-4"
            >
                <img
                    src={
                        saved
                            ? "https://cdn-icons-png.flaticon.com/512/5662/5662990.png"
                            : "https://cdn-icons-png.flaticon.com/512/5662/5662990.png"
                    }
                    alt="Save Job"
                    className={`w-6 h-6 transition-all duration-200 ${saved ? "scale-110" : "opacity-40 hover:opacity-100"
                        }`}
                />
            </button>

            <h3 className="text-xl font-semibold mb-2">
                {job.title}
            </h3>

            <p className="text-gray-600">{job.company}</p>
            <p className="text-gray-600">{job.location}</p>
            <p className="text-gray-600 mb-4">{job.salary}</p>

            <button
                onClick={() => navigate(`/job/${job.id}`)}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
                View Details
            </button>

        </div>
    );
}

export default JobCard;