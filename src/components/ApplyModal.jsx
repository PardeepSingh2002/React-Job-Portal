import { useState } from "react";

function ApplyModal({ job, onClose }) {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [resume, setResume] = useState(null);
    const [coverLetter, setCoverLetter] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        const application = {
            jobId: job.id,
            jobTitle: job.title,
            name,
            email,
            resume: resume ? resume.name : "",
            coverLetter,
            date: new Date().toLocaleDateString()
        };

        const existing =
            JSON.parse(localStorage.getItem("jobApplications")) || [];

        localStorage.setItem(
            "jobApplications",
            JSON.stringify([...existing, application])
        );

        alert("Application submitted!");

        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">

            <div className="bg-white p-6 rounded w-full max-w-md">

                <h2 className="text-xl font-bold mb-4">
                    Apply for {job.title}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <input
                        type="text"
                        placeholder="Your Name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full border p-2 rounded"
                    />

                    <input
                        type="email"
                        placeholder="Email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full border p-2 rounded"
                    />

                    <input
                        type="file"
                        required
                        onChange={(e) => setResume(e.target.files[0])}
                        className="w-full border p-2 rounded"
                    />

                    <textarea
                        placeholder="Cover Letter"
                        value={coverLetter}
                        onChange={(e) => setCoverLetter(e.target.value)}
                        className="w-full border p-2 rounded"
                    />

                    <div className="flex justify-between">

                        <button
                            type="button"
                            onClick={onClose}
                            className="bg-gray-400 text-white px-4 py-2 rounded"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="bg-blue-600 text-white px-4 py-2 rounded"
                        >
                            Submit
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default ApplyModal;