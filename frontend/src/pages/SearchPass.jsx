import { useContext, useState } from "react";
import { WorkerContext } from "../context/WorkerContext";

function SearchPass() {
  const { workerData } =
    useContext(WorkerContext);

  const [searchValue, setSearchValue] =
    useState("");

  const [foundWorker, setFoundWorker] =
    useState(null);

  const handleSearch = () => {

    if (
      searchValue === workerData.aadhaar ||
      searchValue === workerData.phone ||
      searchValue === "LBR-2025-001"
    ) {

      setFoundWorker(workerData);

    } else {

      setFoundWorker(null);

      alert("No Pass Found");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold mb-8">
        Search Worker Pass
      </h1>

      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-4xl">

        <div className="flex gap-4 mb-8">

          <input
            type="text"
            value={searchValue}
            onChange={(e) =>
              setSearchValue(e.target.value)
            }
            placeholder="Search by Labour ID / Aadhaar / Phone"
            className="flex-1 p-4 border rounded-xl"
          />

          <button
            onClick={handleSearch}
            className="bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700"
          >
            Search
          </button>

        </div>

        {foundWorker && (

          <div className="border rounded-2xl p-8 bg-gray-50">

            <div className="flex flex-col md:flex-row gap-8">

              <div>

                {foundWorker.photo ? (
                  <img
                    src={foundWorker.photo}
                    alt="Worker"
                    className="w-40 h-48 rounded-xl object-cover border"
                  />
                ) : (
                  <div className="w-40 h-48 bg-gray-300 rounded-xl flex items-center justify-center">
                    No Photo
                  </div>
                )}

              </div>

              <div className="space-y-3 text-lg">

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
                  {foundWorker.name}
                </p>

                <p>
                  <span className="font-bold">
                    Aadhaar:
                  </span>
                  {" "}
                  {foundWorker.aadhaar}
                </p>

                <p>
                  <span className="font-bold">
                    Contractor:
                  </span>
                  {" "}
                  {foundWorker.contractor}
                </p>

                <p>
                  <span className="font-bold">
                    Gate Access:
                  </span>
                  {" "}
                  {foundWorker.gateAccess}
                </p>

                <p>
                  <span className="font-bold">
                    Area Access:
                  </span>
                  {" "}
                  {foundWorker.areaAccess.join(", ")}
                </p>

                <p>
                  <span className="font-bold">
                    Validity:
                  </span>
                  {" "}
                  {foundWorker.fromDate}
                  {" "}to{" "}
                  {foundWorker.toDate}
                </p>

                <p>
                  <span className="font-bold">
                    Status:
                  </span>

                  <span
                    className={`ml-2 font-bold
                    ${
                      foundWorker.status === "Approved"
                        ? "text-green-600"
                        : foundWorker.status === "Rejected"
                        ? "text-red-600"
                        : foundWorker.status === "Blacklisted"
                        ? "text-black"
                        : "text-yellow-600"
                    }`}
                  >
                    {foundWorker.status}
                  </span>
                </p>

              </div>

            </div>

          </div>

        )}

      </div>

    </div>
  );
}

export default SearchPass;