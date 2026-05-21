import { useContext } from "react";
import { WorkerContext } from "../context/WorkerContext";

function GeneratePass() {

  const { workerData, setWorkerData } = useContext(WorkerContext);
  const labourId = "LBR-2025-001";

  
  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold mb-8">
        Generate Entry Pass
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

        <div className="bg-white p-8 rounded-2xl shadow-lg">

          <h2 className="text-2xl font-semibold mb-6">
            Pass Details
          </h2>

          <div className="space-y-5">

            <div>
              <label className="font-semibold">
                Gate Access
              </label>

              <input
                type="text"
                value={workerData.gateAccess}
                onChange={(e) =>
                  setWorkerData({
                    ...workerData,
                    gateAccess: e.target.value,
                  })
                }
                placeholder="Gate 1, Gate 2"
                className="w-full p-3 border rounded-lg mt-2"
              />
            </div>

            <div>
              <label className="font-semibold">
                Area Access
              </label>

              <input
                type="text"
                value={workerData.areaAccess}
                onChange={(e) =>
                  setWorkerData({
                    ...workerData,
                    areaAccess: e.target.value,
                  })
                }    
                placeholder="A1, A2"
                className="w-full p-3 border rounded-lg mt-2"
              />
            </div>

            <div>
              <label className="font-semibold">
                Valid From
              </label>

              <input
                type="date"
                value={workerData.fromDate}
                onChange={(e) =>
                  setWorkerData({
                    ...workerData,
                    fromDate: e.target.value,
                  })
                }
                className="w-full p-3 border rounded-lg mt-2"
              />
            </div>

            <div>
              <label className="font-semibold">
                Valid To
              </label>

              <input
                type="date"
                value={workerData.toDate}
                onChange={(e) =>
                  setWorkerData({
                    ...workerData,
                    toDate: e.target.value,
                  })
                }                   
                className="w-full p-3 border rounded-lg mt-2"
              />
            </div>

            <button
              className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700"
            >
              Send Pass For Approval
            </button>

          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg">

          <div className="border-4 border-blue-600 rounded-2xl p-6">

            <h2 className="text-3xl font-bold text-center mb-6">
              Aerodrome Entry Permit
            </h2>

            <div className="flex justify-center mb-6">
              <div className="w-32 h-40 bg-gray-300 rounded-xl flex items-center justify-center">
                Worker Photo
              </div>
            </div>

            <div className="space-y-3 text-lg">

              <p>
                <span className="font-bold">Labour ID:</span> {labourId}
              </p>

              <p>
                <span className="font-bold">Name:</span> {workerData.name}
              </p>

              <p>
                <span className="font-bold">Contractor:</span> {workerData.contractor}
              </p>

              <p>
                <span className="font-bold">Gate Access:</span> {workerData.gateAccess}
              </p>

              <p>
                <span className="font-bold">Area Access:</span> {workerData.areaAccess}
              </p>

              <p>
                <span className="font-bold">Validity:</span>
                {" "}
                {workerData.fromDate || "Start Date"}
                {" "}to{" "}
                {workerData.toDate || "End Date"}
              </p>

            </div>

            <div className="mt-8 flex justify-between items-center">

              <div className="w-24 h-24 bg-gray-300 rounded-lg flex items-center justify-center">
                QR
              </div>

              <div className="text-right">
                <p className="font-bold text-green-600">
                  Pending Manager Approval
                </p>

                <p className="text-sm">
                  Digital Signature Required
                </p>
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default GeneratePass;