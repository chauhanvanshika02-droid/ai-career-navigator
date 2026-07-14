import { Link } from "react-router-dom";

function Home() {

  return (

    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">

      <h1 className="text-7xl font-extrabold text-center leading-tight">

        AI Career
        <span className="text-blue-500">
          {" "}Navigator
        </span>

      </h1>

      <p className="text-gray-400 text-xl mt-6 text-center max-w-2xl">

        Get AI-powered career recommendations,
        personalized roadmaps, salary insights,
        and resume guidance using modern AI technology.

      </p>

      <div className="flex gap-6 mt-10">

        <Link
          to="/register"
          className="bg-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition"
        >
          Get Started
        </Link>

        <Link
          to="/career-advice"
          className="border border-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-black transition"
        >
          Try AI Demo
        </Link>

      </div>

      <div className="grid md:grid-cols-3 gap-8 mt-24 w-full max-w-6xl">

        <div className="bg-gray-900 p-8 rounded-2xl">
          <h2 className="text-2xl font-bold mb-4">
            AI Recommendations
          </h2>

          <p className="text-gray-400">
            Get personalized career paths based
            on your skills and interests.
          </p>
        </div>

        <div className="bg-gray-900 p-8 rounded-2xl">
          <h2 className="text-2xl font-bold mb-4">
            Resume Analysis
          </h2>

          <p className="text-gray-400">
            Upload resumes and improve ATS scores
            with AI-powered insights.
          </p>
        </div>

        <div className="bg-gray-900 p-8 rounded-2xl">
          <h2 className="text-2xl font-bold mb-4">
            Career Roadmaps
          </h2>

          <p className="text-gray-400">
            Follow step-by-step guidance to land
            internships and top tech jobs.
          </p>
        </div>

      </div>

    </div>
  );
}

export default Home;