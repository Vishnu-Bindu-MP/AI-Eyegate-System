import { useNavigate } from "react-router-dom";
import {
  FaCamera,
  FaUserPlus,
  FaIdCard,
  FaSearch,
  FaBan,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";

function RegistrationDashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold mb-10">
        Registration Officer Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        <div
          onClick={() => navigate("/ai-face-scan")}
          className="bg-white p-6 rounded-2xl shadow-lg cursor-pointer hover:scale-105 transition"
        >
          <FaCamera className="text-4xl mb-4 text-blue-600" />
          <h2 className="text-2xl font-semibold mb-2">
            AI Face Scan
          </h2>
          <p>
            Scan temporary worker face using webcam AI system.
          </p>
        </div>

        <div
          onClick={() => navigate("/new-registration")}
          className="bg-white p-6 rounded-2xl shadow-lg cursor-pointer hover:scale-105 transition"
        >
          <FaUserPlus className="text-4xl mb-4 text-green-600" />
          <h2 className="text-2xl font-semibold mb-2">
            New Registration
          </h2>
          <p>
            Register new temporary workers with Aadhaar verification.
          </p>
        </div>

        <div
          onClick={() => navigate("/generate-pass")}
          className="bg-white p-6 rounded-2xl shadow-lg cursor-pointer hover:scale-105 transition"
        >
          <FaIdCard className="text-4xl mb-4 text-purple-600" />
          <h2 className="text-2xl font-semibold mb-2">
            Renew Entry Pass
          </h2>
          <p>
            Renew or generate temporary entry permits.
          </p>
        </div>

        <div
          onClick={() =>
            navigate("/search-pass")
          }
          className="bg-white p-6 rounded-2xl shadow-lg cursor-pointer hover:scale-105 transition"
        >
          <FaSearch
            className="text-4xl mb-4 text-blue-600"
          />

          <h2 className="text-2xl font-semibold mb-2">
            Search Pass
          </h2>

          <p className="text-gray-600">
            Search worker passes using Labour ID or Aadhaar.
          </p>
        </div>

        <div
          onClick={() =>
            navigate("/blacklisted-workers")
          }
          className="bg-white p-6 rounded-2xl shadow-lg cursor-pointer hover:scale-105 transition"
        >
          <FaBan
            className="text-4xl mb-4 text-red-600"
          />

          <h2 className="text-2xl font-semibold mb-2">
            Blacklisted Workers
          </h2>

          <p>
            View blocked workers and security alerts.
          </p>
        </div>

        <div
          onClick={() =>
            navigate("/approved-passes")
          }
          className="bg-white p-6 rounded-2xl shadow-lg cursor-pointer hover:scale-105 transition"
        >
          <FaCheckCircle
            className="text-4xl mb-4 text-green-600"
          />

          <h2 className="text-2xl font-semibold mb-2">
            Approved Passes
          </h2>

          <p>
            View manager-approved digitally signed passes.
          </p>
        </div>

        <div
          onClick={() =>
            navigate("/rejected-passes")
          }
          className="bg-white p-6 rounded-2xl shadow-lg cursor-pointer hover:scale-105 transition"
        >
          <FaTimesCircle
            className="text-4xl mb-4 text-red-600"
          />

          <h2 className="text-2xl font-semibold mb-2">
            Rejected Passes
          </h2>

          <p>
            Review rejected applications and resend requests.
          </p>
        </div>

      </div>
    </div>
  );
}

export default RegistrationDashboard;