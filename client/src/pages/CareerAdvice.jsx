import { useState } from "react";

import API from "../services/api";

function CareerAdvice() {

  const [skills, setSkills] = useState("");
  const [interests, setInterests] = useState("");

  const [advice, setAdvice] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const token = localStorage.getItem("token");

      const res = await API.post(
        "/ai/career-advice",
        {
          skills,
          interests,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setAdvice(res.data.advice);

    } catch (error) {

      console.log(error);

      alert("Failed to fetch career advice");
    }
  };

  return (

    <div className="min-h-screen flex flex-col items-center p-10">

      <h1 className="text-5xl font-bold mb-10">
        AI Career Advisor 🤖
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-gray-900 p-8 rounded-xl w-full max-w-2xl space-y-5"
      >

        <input
          type="text"
          placeholder="Enter your skills"
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
          className="w-full p-4 rounded bg-gray-800"
        />

        <input
          type="text"
          placeholder="Enter your interests"
          value={interests}
          onChange={(e) => setInterests(e.target.value)}
          className="w-full p-4 rounded bg-gray-800"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 p-4 rounded font-bold"
        >
          Generate Career Advice
        </button>

      </form>

      {
        advice && (

          <div className="bg-gray-900 mt-10 p-8 rounded-xl w-full max-w-3xl whitespace-pre-wrap">

            <h2 className="text-3xl font-bold mb-5">
              AI Recommendation
            </h2>

            <p>{advice}</p>

          </div>
        )
      }

    </div>
  );
}

export default CareerAdvice;