import { useContext, useState } from "react";
import { WorkerContext } from "../context/WorkerContext";

function ManagerDashboard() {
  const {
    workerData,
    setWorkerData,
  } = useContext(WorkerContext);
  const [blacklistReason,
    setBlacklistReason] = useState("");

  const [customReason,
    setCustomReason] = useState("");

  const approvePass = () => {
    const now = new Date();

    setWorkerData({
      ...workerData,
      status: "Approved",
      approvedBy: "Manager Name",
      managerPosition: "Security Department",
      company: "Cochin International Airport Limited",
      officeAddress:
        "Kochi Airport P.O. Ernakulam - 683111",
      approvedAt:
        now.toLocaleString(),
    });

  };

  const rejectPass = () => {

    const finalReason =
      blacklistReason === "Other"
        ? customReason
        : blacklistReason;

    if (!finalReason) {
      alert(
        "Please select rejection reason"
      );
      return;
    }

    setWorkerData({
      ...workerData,
      status: "Rejected",
      rejectionReason:
        finalReason,
    });

  };

  const blacklistWorker = () => {

    const finalReason =
      blacklistReason === "Other"
        ? customReason
        : blacklistReason;

    if (!finalReason) {
      alert(
        "Please select blacklist reason"
      );
      return;
    }

    setWorkerData({
      ...workerData,
      status: "Blacklisted",
      blacklistReason: finalReason,
    });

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

            <div className="space-y-3 text-[15px]">

              <div className="flex justify-between border-b pb-2">
                <span className="font-semibold text-gray-600">
                  Permit ID
                </span>
                <span className="font-medium">
                  {workerData.permitNumber}
                </span>
              </div>

              <div className="flex justify-between border-b pb-2">
                <span className="font-semibold text-gray-600">
                  Labour ID
                </span>
                <span className="font-medium">
                  {workerData.labourId}
                </span>
              </div>

              <div className="flex justify-between border-b pb-2">
                <span className="font-semibold text-gray-600">
                  Name
                </span>
                <span className="font-medium">
                  {workerData.name}
                </span>
              </div>

              <div className="flex justify-between border-b pb-2">
                <span className="font-semibold text-gray-600">
                  Date of Birth
                </span>
                <span className="font-medium">
                  {workerData.dob}
                </span>
              </div>

              <div className="flex justify-between border-b pb-2">
                <span className="font-semibold text-gray-600">
                  Contractor
                </span>
                <span className="font-medium">
                  {workerData.contractor}
                </span>
              </div>

              <div className="flex justify-between border-b pb-2">
                <span className="font-semibold text-gray-600">
                  Work Type
                </span>
                <span className="font-medium text-right">
                  {workerData.natureOfWork === "Other"
                    ? workerData.otherWork
                    : workerData.natureOfWork}
                </span>
              </div>

              <div className="flex justify-between border-b pb-2">
                <span className="font-semibold text-gray-600">
                  Gate
                </span>
                <span className="font-medium">
                  {workerData.gateAccess}
                </span>
              </div>

              <div className="flex justify-between border-b pb-2">
                <span className="font-semibold text-gray-600">
                  Area
                </span>
                <span className="font-medium">
                  {workerData.areaAccess?.join(", ")}
                </span>
              </div>

              <div className="flex justify-between border-b pb-2">
                <span className="font-semibold text-gray-600">
                  Validity
                </span>

                <span className="font-medium text-right">
                  {workerData.fromDate}
                  {" "}
                  {workerData.fromTime}
                  <br />
                  to
                  <br />
                  {workerData.toDate}
                  {" "}
                  {workerData.toTime}
                </span>
              </div>

            </div>

            <div className="flex flex-col items-center justify-center">

              {workerData.photo ? (
                <img
                  src={workerData.photo}
                  alt="Worker"
                  className="w-40 h-48 rounded-xl object-cover border-2 border-gray-400 mb-6"
                />
              ) : (
                <div className="w-40 h-48 bg-gray-300 rounded-xl flex items-center justify-center mb-6">
                  No Photo
                </div>
              )}

              <div
                className={`px-6 py-4 rounded-2xl text-white font-bold text-center shadow-lg w-full max-w-sm
                ${
                  workerData.status === "Approved"
                    ? "bg-green-600"
                    : workerData.status === "Rejected"
                    ? "bg-red-600"
                    : workerData.status === "Blacklisted"
                    ? "bg-black"
                    : "bg-yellow-500"
                }`}
              >
                <p className="text-lg">
                  {workerData.status === "Approved"
                    ? "✓ Digitally Signed & Approved"
                    : workerData.status === "Rejected"
                    ? "✕ Rejected"
                    : workerData.status === "Blacklisted"
                    ? "⚠ Blacklisted"
                    : "Pending Approval"}
                </p>

                {workerData.status === "Approved" && (
                  <div className="text-sm mt-3 text-white/90">
                    <p className="font-semibold">
                      {workerData.approvedBy}
                    </p>

                    <p>
                      {workerData.managerPosition}
                    </p>

                    <p className="text-xs mt-1">
                      {workerData.company}
                    </p>

                    <p className="text-xs">
                      {workerData.officeAddress}
                    </p>

                    <p className="text-xs mt-2 font-semibold">
                      Approved On
                    </p>

                    <p className="text-xs">
                      {workerData.approvedAt}
                    </p>
                  </div>
                )}

                {workerData.status === "Rejected" && (
                  <p className="text-sm mt-3">
                    Reason:
                    {" "}
                    {workerData.rejectionReason}
                  </p>
                )}

                {workerData.status === "Blacklisted" && (
                <p className="text-sm mt-3">
                  Reason:
                  {" "}
                  {workerData.blacklistReason}
                </p>
              )}
            </div>

            </div>

          </div>

          <div className="mt-8">

            <label className="font-semibold">
              Rejection / Blacklist Reason
            </label>

            <select
              value={blacklistReason}
              onChange={(e) =>
                setBlacklistReason(
                  e.target.value
               )
              }
              className="w-full p-3 border rounded-lg mt-2"
            >

              <option value="">
                Select Reason
              </option>

              <option value="Fake Documents">
                Fake Documents
              </option>

              <option value="Security Violation">
                Security Violation
              </option>

              <option value="Unauthorized Area Access">
                Unauthorized Area Access
              </option>

              <option value="Fraudulent Identity">
                Fraudulent Identity
              </option>

              <option value="Expired Pass Misuse">
                Expired Pass Misuse
              </option>

              <option value="Behavioural Misconduct">
                Behavioural Misconduct
              </option>

              <option value="Safety Violation">
                Safety Violation
              </option>

              <option value="Criminal/Security Alert">
                Criminal/Security Alert
              </option>

              <option value="Contractor Request">
                Contractor Request
              </option>

              <option value="Repeated Rule Violation">
                Repeated Rule Violation
              </option>

              <option value="Other">
                Other
              </option>

            </select>

            {blacklistReason ===
              "Other" && (

              <textarea
                value={customReason}
                onChange={(e) =>
                  setCustomReason(
                    e.target.value
                  )
                }
                placeholder="Enter custom reason"
                className="w-full p-3 border rounded-lg mt-3"
              />

             )}

          </div>

          <div className="flex gap-6 mt-10 justify-center flex-wrap">

            <button
              onClick={approvePass}
              disabled={
                workerData.status !== "Pending Approval" || blacklistReason
              }
              className={`px-8 py-3 rounded-xl text-white transition
              ${
                workerData.status !== "Pending Approval" || blacklistReason
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700"
              }`}
            >
              Approve & Digitally Sign
            </button>

            <button
              onClick={rejectPass}
              disabled={workerData.status !== "Pending Approval"}
              className={`px-8 py-3 rounded-xl text-white transition
              ${
                workerData.status !== "Pending Approval"
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-red-600 hover:bg-red-700"
             }`}
            >
              Reject Pass
            </button>

            <button
              onClick={blacklistWorker}
              disabled={workerData.status !== "Pending Approval"}
              className={`px-8 py-3 rounded-xl text-white transition
              ${
                workerData.status !== "Pending Approval"
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-black hover:bg-gray-800"
              }`}
            >
              Reject and Blacklist
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}

export default ManagerDashboard;