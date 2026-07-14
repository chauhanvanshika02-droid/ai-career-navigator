function SkillTracking() {

  return (

    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-10">
        Skill Tracking 📈
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        <div className="bg-gray-900 p-8 rounded-2xl">

          <h2 className="text-2xl font-bold mb-4">
            MERN Stack
          </h2>

          <p className="text-blue-500 text-4xl font-bold">
            75%
          </p>

        </div>

        <div className="bg-gray-900 p-8 rounded-2xl">

          <h2 className="text-2xl font-bold mb-4">
            DSA
          </h2>

          <p className="text-green-500 text-4xl font-bold">
            60%
          </p>

        </div>

        <div className="bg-gray-900 p-8 rounded-2xl">

          <h2 className="text-2xl font-bold mb-4">
            Cloud Computing
          </h2>

          <p className="text-yellow-500 text-4xl font-bold">
            40%
          </p>

        </div>

      </div>

    </div>
  );
}

export default SkillTracking;