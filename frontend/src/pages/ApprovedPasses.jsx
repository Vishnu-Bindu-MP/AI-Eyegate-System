import { useContext } from "react";
import { WorkerContext } from "../context/WorkerContext";

function ApprovedPasses() {

  const { workerData } =
    useContext(WorkerContext);

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold mb-8">
        Approved Passes
      </h1>

      {workerData.status ===
      "Approved" ? (

        <div className="bg-white p-8 rounded-2xl shadow-lg max-w-5xl">

          <div className="flex flex-col md:flex-row gap-8">

            <div>

              {workerData.photo ? (
                <img
                  src={workerData.photo}
                  alt="Worker"
                  className="w-40 h-48 rounded-xl object-cover border"
                />
              ) : (
                <div className="w-40 h-48 bg-gray-300 rounded-xl flex items-center justify-center">
                  No Photo
                </div>
              )}

            </div>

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
                  Name:
                </span>
                {" "}
                {workerData.name}
              </p>

              <p>
                <span className="font-bold">
                  Aadhaar:
                </span>
                {" "}
                {workerData.aadhaar}
              </p>

              <p>
                <span className="font-bold">
                  Contractor:
                </span>
                {" "}
                {workerData.contractor}
              </p>

              <p>
                <span className="font-bold">
                  Gate Access:
                </span>
                {" "}
                {workerData.gateAccess}
              </p>

              <p>
                <span className="font-bold">
                  Area Access:
                </span>
                {" "}
                {workerData.areaAccess.join(", ")}
              </p>

              <p>
                <span className="font-bold">
                  Validity:
                </span>
                {" "}
                {workerData.fromDate}
                {" "}to{" "}
                {workerData.toDate}
              </p>

              <div className="inline-block bg-green-600 text-white px-6 py-3 rounded-xl font-bold">
                ✓ Digitally Signed & Approved
              </div>

            </div>

          </div>

        </div>

      ) : (

        <div className="bg-white p-8 rounded-2xl shadow-lg text-center text-xl font-semibold">
          No Approved Passes
        </div>

      )}

    </div>
  );
}

export default ApprovedPasses;