const { GoogleGenerativeAI } = require("@google/generative-ai");

console.log(process.env.GEMINI_API_KEY);

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

exports.getCareerAdvice = async (req, res) => {

  try {

    const { skills, interests } = req.body;

    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
    });

    const prompt = `
    You are an AI Career Coach.

    Suggest the best tech careers for a student with:

    Skills: ${skills}

    Interests: ${interests}

    Also provide:
    1. Career recommendations
    2. Required skills
    3. Salary trends
    4. Roadmap to achieve the career
    5. Best resources to learn
    `;

    
    // TEMPORARY MOCK AI RESPONSE
    // Replace later with Gemini API response

    const response = `
    Recommended Careers:
    1. AI Engineer
    2. Cloud Engineer
    3. Backend Developer

    Required Skills:
    - Data Structures & Algorithms
    - MERN Stack
    - Docker & Kubernetes
    - AWS / Cloud Computing
    - Machine Learning Basics

    Salary Trends:
    - AI Engineer: ₹15-40 LPA
    - Cloud Engineer: ₹12-30 LPA
    - Backend Developer: ₹10-25 LPA

    Roadmap:
    1. Master JavaScript
    2. Build MERN Projects
    3. Learn System Design
    4. Practice DSA daily
    5. Learn Cloud & DevOps

    Best Resources:
    - freeCodeCamp
    - Full Stack Open
    - Roadmap.sh
    - AWS Academy
    - LeetCode
    `;


    res.json({
      success: true,
      advice: response,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "AI generation failed",
    });
  }
};