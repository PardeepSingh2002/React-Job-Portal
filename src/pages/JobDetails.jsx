import { useParams } from "react-router-dom";
import { useContext, useEffect } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { defaultJobs } from "../Data/JobData";
import ApplyModal from "../components/ApplyModal";
import { useState } from "react";

function JobDetails() {

    const { theme } = useContext(ThemeContext);
    const { id } = useParams();

    // recruiter jobs
    const recruiterJobs =
        JSON.parse(localStorage.getItem("postedJobs")) || [];

    // combine both
    const allJobs = [...defaultJobs, ...recruiterJobs];

    // find job
    const job = allJobs.find((j) => j.id.toString() === id);

    // Modal state
    const[showModal, setShowModal] = useState(false);

    //saved jobs
    const[saved, setSaved] = useState(false);

    useEffect(() => {
        const savedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];
        const exists=savedJobs.find((j) => j.id=== job?.id);
        if(exists) setSaved(true);

    },[job]);
    const handleSaveJob = () => {
        let savedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];
        const exists = savedJobs.find((j) => j.id === job.id);
        if (exists) {
            savedJobs = savedJobs.filter((j) => j.id !== job.id);
            setSaved(false);
        } else {
            savedJobs.push(job);
            setSaved(true);
        }
            localStorage.setItem("savedJobs", JSON.stringify(savedJobs));
    }

    if (!job) {
        return (
            <div className="px-6 py-10">
                <p className="text-gray-500">Job not found.</p>
            </div>
        );
    }

    return (
        <div className={`px-6 py-10 max-w-3xl mx-auto min-h-screen ${theme === "light"
            ? "bg-white text-black"
            : "bg-gray-900 text-white"
            }`}>

            <h1 className="text-3xl font-bold mb-4">
                {job.title}
            </h1>

            <p className="text-gray-600 mb-2">
                Company:
                <span className="font-semibold ml-1">
                    {job.company}
                </span>
            </p>

            <p className="text-gray-600 mb-2">
                Location:
                <span className="font-semibold ml-1">
                    {job.location}
                </span>
            </p>

            <p className="text-green-600 font-semibold mb-4">
                Salary: {job.salary}
            </p>

            <hr className="my-4" />

            <h2 className="text-xl font-semibold mb-2">
                Job Description
            </h2>

            <p className="text-gray-600 mb-6">
                {job.description || "No description provided."}
            </p>

            {/* Action Buttons */}

            <div className="flex gap-4">

                <button
                    onClick={() => setShowModal(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded transition"
                >
                    Apply Now
                </button>
                <button
                    onClick={handleSaveJob}
                    className={`px-6 py-2 rounded transition transform hover:scale-105 ${saved
                            ? "bg-green-600 text-white"
                            : "bg-gray-300 text-black hover:bg-gray-400"
                        }`}
                >
                    {saved ? "Saved" : "Save Job"}
                </button>

            </div>

            {showModal && (
                <ApplyModal
                    job={job}
                    onClose={() => setShowModal(false)}
                />
            )}

        </div>
    );
}
export default JobDetails;