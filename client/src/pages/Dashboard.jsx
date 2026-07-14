import { useNavigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();

  return (

    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-10">
        Dashboard 📊
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        <div
          onClick={() => navigate("/career-advice")}
          className="bg-gray-900 p-8 rounded-2xl cursor-pointer hover:bg-gray-800 transition"
        >

          <h2 className="text-2xl font-bold mb-4">
            AI Career Advice
          </h2>

          <p className="text-gray-400">
            Get personalized AI-generated
            career guidance and roadmaps.
          </p>

        </div>

        <div
          onClick={() => navigate("/resume-upload")}
          className="bg-gray-900 p-8 rounded-2xl cursor-pointer hover:bg-gray-800 transition"
        >

          <h2 className="text-2xl font-bold mb-4">
            Resume Analyzer
          </h2>

          <p className="text-gray-400">
            Upload resumes and improve
            ATS scores using AI insights.
          </p>

        </div>

        <div
          onClick={() => navigate("/skill-tracking")}
          className="bg-gray-900 p-8 rounded-2xl cursor-pointer hover:bg-gray-800 transition"
        >

          <h2 className="text-2xl font-bold mb-4">
            Skill Tracking
          </h2>

          <p className="text-gray-400">
            Track your learning progress
            and career preparation journey.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;