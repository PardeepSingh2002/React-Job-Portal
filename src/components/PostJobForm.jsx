import { useState } from "react";

function PostJobForm() {

    const [job, setJob] = useState({
        title: "",
        company: "",
        location: "",
        salary: "",
        description: ""
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setJob({
            ...job,
            [e.target.name]: e.target.value
        });
    };

    const validate = () => {
        const newErrors = {};

        if (!job.title) newErrors.title = "Job title required";
        if (!job.company) newErrors.company = "Company required";
        if (!job.location) newErrors.location = "Location required";
        if (!job.salary) newErrors.salary = "Salary required";
        if (!job.description) newErrors.description = "Description required";

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validate()) return;

        const existingJobs = JSON.parse(localStorage.getItem("postedJobs")) || [];

        const newJob = {
            id: Date.now(),
            ...job
        };

        localStorage.setItem(
            "postedJobs",
            JSON.stringify([...existingJobs, newJob])
        );

        alert("Job posted successfully!");

        setJob({
            title: "",
            company: "",
            location: "",
            salary: "",
            description: ""
        });
    };

    return (
        <div className="grid md:grid-cols-2 gap-8 mt-6">

            {/* FORM */}

            <form
                onSubmit={handleSubmit}
                className="bg-gray-100 p-6 rounded shadow"
            >
                <h2 className="text-xl font-bold mb-4">Post a Job</h2>

                <input
                    name="title"
                    placeholder="Job Title"
                    value={job.title}
                    onChange={handleChange}
                    className="w-full p-2 mb-2 border rounded"
                />
                {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}

                <input
                    name="company"
                    placeholder="Company Name"
                    value={job.company}
                    onChange={handleChange}
                    className="w-full p-2 mb-2 border rounded"
                />
                {errors.company && <p className="text-red-500 text-sm">{errors.company}</p>}

                <input
                    name="location"
                    placeholder="Location"
                    value={job.location}
                    onChange={handleChange}
                    className="w-full p-2 mb-2 border rounded"
                />
                {errors.location && <p className="text-red-500 text-sm">{errors.location}</p>}

                <input
                    name="salary"
                    placeholder="Salary"
                    value={job.salary}
                    onChange={handleChange}
                    className="w-full p-2 mb-2 border rounded"
                />
                {errors.salary && <p className="text-red-500 text-sm">{errors.salary}</p>}

                <textarea
                    name="description"
                    placeholder="Job Description"
                    value={job.description}
                    onChange={handleChange}
                    className="w-full p-2 mb-2 border rounded"
                />

                {errors.description && (
                    <p className="text-red-500 text-sm">{errors.description}</p>
                )}

                <button
                    type="submit"
                    className="bg-green-600 text-white px-4 py-2 mt-4 rounded"
                >
                    Post Job
                </button>
            </form>

            {/* LIVE PREVIEW */}

            <div className="border p-6 rounded shadow bg-white">
                <h2 className="text-xl font-bold mb-4">Live Preview</h2>

                <h3 className="text-lg font-bold">
                    {job.title || "Job Title"}
                </h3>

                <p className="text-gray-600">
                    {job.company || "Company"} • {job.location || "Location"}
                </p>

                <p className="text-green-600 font-semibold mt-2">
                    {job.salary || "Salary"}
                </p>

                <p className="mt-4 text-gray-700">
                    {job.description || "Job description preview will appear here."}
                </p>
            </div>

        </div>
    );
}

export default PostJobForm;