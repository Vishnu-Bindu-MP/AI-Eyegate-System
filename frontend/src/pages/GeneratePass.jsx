import { useContext } from "react";
import { WorkerContext } from "../context/WorkerContext";
import { useNavigate } from "react-router-dom";
import cialLogo from "../assets/cial_logo.png";
import { QRCode } from "react-qr-code";

function GeneratePass() {
  const gateAreaMapping = {

    G_T1D: ["T", "D"],
  
    G_T1S: ["T", "D", "S", "P"],

    G_T3D: ["T", "I"],

    G_T3S: ["T", "I", "S", "P"],

    G_ASD: ["S", "A"],

    G_BMR: ["B", "A"],

    G_ARR: ["T", "D", "I"],

    G_PV1: ["A"],

    G_PV2: ["A"],

    G_CMG: ["C"],

    G_CAG: ["C", "A"],

    G_EHG: ["A", "M"],

    G_ADM: ["O"],

    G_VIP: ["P", "T"],

    G_CAT: ["A"],

  };
  const workTypes = [

    "Maintenance",
    "AMC",
    "Bird Chasing",
    "Cable Laying",
    "CCTV Service / Maintenance",
    "Civil",
    "Cleaning",
    "Commercial",
    "Electrical",
    "Emergency",
    "Garden",
    "Grass Cutting",
    "Installation Work",
    "Other",

  ];

  const {
    workerData,
    setWorkerData,
    workers
  } = useContext(WorkerContext);
  const navigate = useNavigate();
  const permitNumber =
    "P" +
    String(workers.length+1)
      .padStart(7, "0");
  const handleApproval = () => {

    if (
      workerData.fromDate &&
      workerData.toDate &&
      workerData.fromDate >
      workerData.toDate
    ) {

      alert(
        "Start Date cannot be greater than End Date"
      );

      return;
    }
    setWorkerData({
      ...workerData,
      permitNumber,
      status: "Pending Approval",
    });

    navigate("/manager-dashboard");
  };

  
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
                Nature of Work
              </label>

              <select
                value={workerData.natureOfWork}
                onChange={(e) =>
                  setWorkerData({
                    ...workerData,
                    natureOfWork:
                      e.target.value,
                  })
                }
                className="w-full p-3 border rounded-lg mt-2"
              >

                <option value="">
                  Select Work Type
                </option>

                {workTypes.map((work) => (
  
                  <option
                    key={work}
                    value={work}
                  >
                    {work}
                  </option>

                ))}

              </select>
            </div>  
            {workerData.natureOfWork ===
              "Other" && (

            <div>
              <label className="font-semibold">
                Specify Work
              </label>

              <input
                type="text"
                value={workerData.otherWork}
                onChange={(e) =>
                  setWorkerData({
                    ...workerData,
                    otherWork:
                    e.target.value,
                  })
                }
                className="w-full p-3 border rounded-lg mt-2"
                placeholder="Enter Work Type"
              />
            </div>

            )}
            <div>
             <label className="font-semibold">
              Gate Access
             </label>

             <select
              value={workerData.gateAccess}
              onChange={(e) =>
                setWorkerData({
                  ...workerData,
                  gateAccess: e.target.value,
                  areaAccess: [],
                })
              }
              className="w-full p-3 border rounded-lg mt-2"
             >

              <option value="">
                Select Gate
              </option>

              <option value="G_T1D">G_T1D</option>
              <option value="G_T1S">G_T1S</option>
              <option value="G_T3D">G_T3D</option>
              <option value="G_T3S">G_T3S</option>
              <option value="G_ASD">G_ASD</option>
              <option value="G_BMR">G_BMR</option>
              <option value="G_ARR">G_ARR</option>
              <option value="G_PV1">G_PV1</option>
              <option value="G_PV2">G_PV2</option>
              <option value="G_CMG">G_CMG</option>
              <option value="G_CAG">G_CAG</option>
              <option value="G_EHG">G_EHG</option>
              <option value="G_ADM">G_ADM</option>
              <option value="G_VIP">G_VIP</option>
              <option value="G_CAT">G_CAT</option>

             </select>
            </div>

            <div>
              <label className="font-semibold">
                Area Access
              </label>

              <div className="mt-3 space-y-2">

                {gateAreaMapping[workerData.gateAccess]?.map((area) => (
 
                  <label
                    key={area}
                    className="flex items-center gap-2"
                  >

                    <input
                     type="checkbox"

                     checked={workerData.areaAccess.includes(area)}
 
                     onChange={(e) => {

                      if (e.target.checked) {

                        setWorkerData({
                          ...workerData,

                          areaAccess: [
                            ...workerData.areaAccess,
                           area,
                          ],
                        });

                      } else {

                        setWorkerData({
                          ...workerData,

                          areaAccess:
                            workerData.areaAccess.filter(
                              (a) => a !== area
                            ),
                       });
                      }
                     }}
                    />

                    {area}

                  </label>

                ))}

              </div>
            </div>

            <div>
              <label className="font-semibold">
                In Date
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
                In Time
              </label>

              <input
                type="time"
                value={workerData.fromTime}
                onChange={(e) =>
                  setWorkerData({
                    ...workerData,
                    fromTime:
                      e.target.value,
                  })
                }
                className="w-full p-3 border rounded-lg mt-2"
              />
            </div>

            <div>
              <label className="font-semibold">
                Out Date
              </label>

              <input
                type="date"
                value={workerData.toDate}
                min={workerData.fromDate}
                onChange={(e) =>
                  setWorkerData({
                    ...workerData,
                    toDate: e.target.value,
                  })
                }                   
                className="w-full p-3 border rounded-lg mt-2"
              />
            </div>
            <div>
              <label className="font-semibold">
                Out Time
              </label>

              <input
                type="time"
                value={workerData.toTime}
                onChange={(e) =>
                  setWorkerData({
                    ...workerData,
                  toTime:
                  e.target.value,
                  })
                }
                className="w-full p-3 border rounded-lg mt-2"
              />
            </div>
            <div className="flex gap-4">

              <button
                onClick={handleApproval}
                className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700"
              >
                Send Pass For Approval
              </button>

              <button
                onClick={() =>
                 navigate("/manager-dashboard")
                }
                className="bg-purple-600 text-white px-6 py-3 rounded-xl hover:bg-purple-700"
              >
                Open Manager Dashboard
              </button>
            </div>

          </div>
        </div>

        <div className="bg-gray-100 p-8 rounded-2xl shadow-lg flex justify-center items-center">

          <div className="w-105 min-h-140 bg-white border-[3px] border-emerald-800 rounded-[28px] shadow-2xl overflow-hidden flex flex-col">

            <div className="bg-linear-to-r from-emerald-900 via-emerald-800 to-emerald-700 text-white px-5 py-4 shadow-md">

              <div className="flex items-center gap-4">

                <img
                  src={cialLogo}
                  alt="CIAL Logo"
                  className="w-16 bg-white rounded-lg p-1.5 shadow-md"
                />

              <div>

                <h2 className="text-[16px] font-black tracking-[1.5px] uppercase leading-tight">
                  Aerodrome Entry Permit
                </h2>

                <p className="text-[12px] text-emerald-100 tracking-wide mt-1">
                  Cochin International Airport Ltd.
                </p>

              </div>

            </div>

          </div>

            <div className="px-5 py-3 flex gap-3 flex-1">

              <div className="shrink-0">

                {workerData.photo ? (

                  <img
                    src={workerData.photo}
                    alt="Worker"
                    className="w-28 h-36 rounded-xl object-cover border-[3px] border-emerald-700 shadow-lg"
                  />

                ) : (

                  <div className="w-28 h-36 bg-gray-200 rounded-xl flex items-center justify-center text-sm">
                    No Photo
                  </div>

                )}

              </div>

              <div className="flex-1 space-y-0.5 text-[12px] text-slate-800">

    
                <div className="flex justify-between border-b border-slate-200 pb-1">
                  <span className="font-semibold text-slate-600">
                    Permit ID
                  </span>

                  <span className="font-medium">
                    {permitNumber}
                  </span>
                </div>
             

             
                <div className="flex justify-between border-b border-slate-200 pb-1">
                  <span className="font-semibold text-slate-600">
                    Labour ID:
                  </span>

                  <span className="font-medium">
                    {workerData.labourId}
                  </span>
                </div>
           
                <div className="flex justify-between border-b border-slate-200 pb-1">
                  <span className="font-semibold text-slate-600">
                    Name:
                  </span>

                  <span className="font-medium">
                    {workerData.name}
                  </span>
                </div>
            
                <div className="flex justify-between border-b border-slate-200 pb-1">
                  <span className="font-semibold text-slate-600">
                    Date of Birth:
                  </span>

                  <span className="font-medium">
                    {workerData.dob}
                  </span>
                </div>
           
                <div className="flex justify-between border-b border-slate-200 pb-1">
                  <span className="font-semibold text-slate-600">
                    Contractor:
                  </span>

                  <span className="font-medium">
                    {workerData.contractor}
                  </span>
                </div>
            
                <div className="flex justify-between border-b border-slate-200 pb-1">
                  <span className="font-semibold text-slate-600">
                    Work Type:
                  </span>

                  <span className="font-medium text-right">
                    {workerData.natureOfWork === "Other"
                      ? workerData.otherWork
                      : workerData.natureOfWork}
                  </span>
                </div>
             
                <div className="flex justify-between border-b border-slate-200 pb-1">
                  <span className="font-semibold text-slate-600">
                    Gate:
                  </span>

                  <span className="font-medium">
                    {workerData.gateAccess}
                  </span>
                </div>
            
                <div className="flex justify-between border-b border-slate-200 pb-1">
                  <span className="font-semibold text-slate-600">
                    Area:
                  </span>

                  <span className="font-medium text-right">
                    {workerData.areaAccess.join(", ")}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="mx-5 mt-2 border border-slate-300 rounded-lg overflow-hidden">

              <div className="bg-slate-100 px-4 py-2 border-b border-slate-300">

                <p className="text-[12px] font-bold text-slate-700 tracking-wide">
                  PERMIT VALIDITY
                </p>

              </div>

              <div className="grid grid-cols-2 divide-x divide-slate-300">

                <div className="px-4 py-3">
                  <p className="text-[10px] uppercase text-slate-500 font-semibold">
                    In Date & Time
                  </p>

                  <p className="text-[13px] font-bold text-slate-800 mt-1">
                    {workerData.fromDate}
                  </p>

                  <p className="text-[12px] font-medium text-slate-700">
                    {workerData.fromTime}
                  </p>
                </div>

                <div className="px-4 py-3 text-right">
                  <p className="text-[10px] uppercase text-slate-500 font-semibold">
                    Out Date & Time
                  </p>

                  <p className="text-[13px] font-bold text-slate-800 mt-1">
                    {workerData.toDate}
                  </p>

                  <p className="text-[12px] font-medium text-slate-700">
                    {workerData.toTime}
                  </p>
                </div>

              </div>

            </div>
            <div className="flex-1"></div>

            <div className="border-t border-slate-200 px-5 py-4 bg-slate-50 flex justify-between items-center">

              <div className="bg-white p-1 rounded-lg border border-slate-300 shadow-sm">
                <QRCode
                  size={76}
                  value={JSON.stringify({
                    permitId: permitNumber,
                    labourId: workerData.labourId,
                    name: workerData.name,
                    contractor: workerData.contractor,
                    workType:
                      workerData.natureOfWork === "Other"
                        ? workerData.otherWork
                        : workerData.natureOfWork,
                    gate: workerData.gateAccess,
                    area: workerData.areaAccess,
                    validFrom:
                      `${workerData.fromDate} ${workerData.fromTime}`,
                    validTo:
                      `${workerData.toDate} ${workerData.toTime}`,
                    status: workerData.status,
                  })}
                />
              </div>

              <div className="text-right leading-tight">
                <p className="font-bold text-emerald-700 text-[14px]">
                  Pending Manager Approval
                </p>

                <p className="text-[10px] text-slate-500 mt-1">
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