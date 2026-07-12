import { createContext, useState } from "react";

export const WorkerContext = createContext();

function WorkerProvider({ children }) {

  const [workerData, setWorkerData] = useState({
    name: "",
    aadhaar: "",
    phone: "",
    contractor: "",
    address: "",
    state: "",
    pincode: "",
    country: "",
    gateAccess: "",
    areaAccess: [],
    dob: "",
    labourId: "",
    permitNumber: "",
    fromTime: "",
    toTime: "",
    natureOfWork: "",
    otherWork: "",
    fromDate: "",
    toDate: "",
    photo: "",
    status: "Pending",
    blacklistReason: "",
  });

  const [workers, setWorkers] = useState([]);

  return (
    <WorkerContext.Provider
      value={{
        workerData,
        setWorkerData,

        workers,
        setWorkers,
      }}
    >
      {children}
    </WorkerContext.Provider>
  );
}

export default WorkerProvider;