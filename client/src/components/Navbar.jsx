import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const handleLogout = () => {

    localStorage.removeItem("token");

    navigate("/login");
  };

  return (

    <nav className="bg-gray-900 text-white p-4 flex justify-between items-center">

      <h1 className="text-2xl font-bold">
        AI Career Navigator
      </h1>

      <div className="flex gap-6 items-center">

        <Link to="/">Home</Link>

        {
          !token ? (
            <>
              <Link to="/login">
                Login
              </Link>

              <Link to="/register">
                Register
              </Link>
            </>
          ) : (
            <>
              <Link to="/dashboard">
                Dashboard
              </Link>

              <Link to="/career-advice">
                AI Advice
              </Link>

              <Link to="/resume-upload">
                Resume Upload
              </Link>

              <button
                onClick={handleLogout}
                className="bg-red-600 px-4 py-2 rounded-lg"
              >
                Logout
              </button>
            </>
          )
        }

      </div>

    </nav>
  );
}

export default Navbar;