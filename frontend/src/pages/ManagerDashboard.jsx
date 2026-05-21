import { useState } from "react";

function ManagerDashboard() {

  const [status, setStatus] = useState("Pending Approval");

  const approvePass = () => {
    setStatus("Digitally Signed & Approved");
  };

  const rejectPass = () => {
    setStatus("Rejected");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold mb-8">
        Manager Approval Dashboard
      </h1>

      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-4xl">

        <div className="border-4 border-blue-600 rounded-2xl p-8">

          <h2 className="text-3xl font-bold text-center mb-8">
            Temporary Entry Pass Approval
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            <div className="space-y-4 text-lg">

              <p>
                <span className="font-bold">
                  Labour ID:
                </span>
                {" "}
                LBR-2025-001
              </p>

              <p>
                <span className="font-bold">
                  Worker Name:
                </span>
                {" "}
                Rahul Kumar
              </p>

              <p>
                <span className="font-bold">
                  Contractor:
                </span>
                {" "}
                ABC Contractors
              </p>

              <p>
                <span className="font-bold">
                  Gate Access:
                </span>
                {" "}
                Gate 2
              </p>

              <p>
                <span className="font-bold">
                  Area Access:
                </span>
                {" "}
                A1
              </p>

              <p>
                <span className="font-bold">
                  Validity:
                </span>
                {" "}
                2026-05-20 to 2026-05-25
              </p>

            </div>

            <div className="flex flex-col items-center justify-center">

              <div className="w-40 h-48 bg-gray-300 rounded-xl flex items-center justify-center mb-6">
                Worker Photo
              </div>

              <div
                className={`px-6 py-3 rounded-xl text-white font-bold text-center
                ${
                  status === "Digitally Signed & Approved"
                    ? "bg-green-600"
                    : status === "Rejected"
                    ? "bg-red-600"
                    : "bg-yellow-500"
                }`}
              >
                {status}
              </div>

            </div>

          </div>

          <div className="flex gap-6 mt-10 justify-center">

            <button
              onClick={approvePass}
              className="bg-green-600 text-white px-8 py-3 rounded-xl hover:bg-green-700"
            >
              Approve & Digitally Sign
            </button>

            <button
              onClick={rejectPass}
              className="bg-red-600 text-white px-8 py-3 rounded-xl hover:bg-red-700"
            >
              Reject Pass
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}

export default ManagerDashboard;