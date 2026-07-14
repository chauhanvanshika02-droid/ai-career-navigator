import { useState } from "react";

import API from "../services/api";

function ResumeUpload() {

  const [file, setFile] = useState(null);

  const [message, setMessage] = useState("");

  const [atsData, setAtsData] = useState(null);

  const handleUpload = async (e) => {

    e.preventDefault();

    if (!file) {
      alert("Please select a file");
      return;
    }

    try {

      const token = localStorage.getItem("token");

      const formData = new FormData();

      formData.append("resume", file);

      const res = await API.post(
        "/resume/upload",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setMessage(res.data.message);

      
      // MOCK ATS ANALYSIS

      setAtsData({
        score: 78,
        missingSkills: [
          "Docker",
          "AWS",
          "Kubernetes",
        ],
        suggestions: [
          "Add more measurable achievements",
          "Improve keyword optimization",
          "Add technical projects section",
        ],
      });

    } catch (error) {

      console.log(error);

      alert("Upload failed");
    }
  };

  return (

    <div className="min-h-screen bg-black text-white flex flex-col items-center p-10">

      <h1 className="text-5xl font-bold mb-10">
        Resume Upload 📄
      </h1>

      <form
        onSubmit={handleUpload}
        className="bg-gray-900 p-10 rounded-2xl w-full max-w-xl space-y-6"
      >

        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="w-full p-4 bg-gray-800 rounded"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 p-4 rounded-xl font-bold"
        >
          Upload Resume
        </button>

      </form>

      {
        message && (

          <div className="mt-8 bg-green-700 px-6 py-4 rounded-xl">
            {message}
          </div>
        )
      }

      {
        atsData && (

          <div className="bg-gray-900 mt-10 p-10 rounded-2xl w-full max-w-3xl">

            <h2 className="text-4xl font-bold mb-8">
              ATS Analysis 🚀
            </h2>

            <div className="mb-8">

              <h3 className="text-2xl font-bold mb-2">
                ATS Score
              </h3>

              <p className="text-6xl text-blue-500 font-bold">
                {atsData.score}%
              </p>

            </div>

            <div className="mb-8">

              <h3 className="text-2xl font-bold mb-4">
                Missing Skills
              </h3>

              <div className="flex flex-wrap gap-3">

                {
                  atsData.missingSkills.map(
                    (skill, index) => (

                      <span
                        key={index}
                        className="bg-red-600 px-4 py-2 rounded-full"
                      >
                        {skill}
                      </span>
                    )
                  )
                }

              </div>

            </div>

            <div>

              <h3 className="text-2xl font-bold mb-4">
                Suggestions
              </h3>

              <ul className="space-y-3">

                {
                  atsData.suggestions.map(
                    (suggestion, index) => (

                      <li
                        key={index}
                        className="bg-gray-800 p-4 rounded-xl"
                      >
                        {suggestion}
                      </li>
                    )
                  )
                }

              </ul>

            </div>

          </div>
        )
      }

    </div>
  );
}

export default ResumeUpload;