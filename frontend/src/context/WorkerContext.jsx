import { createContext, useState } from "react";

export const WorkerContext = createContext();

function WorkerProvider({ children }) {

  const [workerData, setWorkerData] = useState({
    name: "",
    aadhaar: "",
    phone: "",
    contractor: "",
    address: "",
    gateAccess: "",
    areaAccess: "",
    fromDate: "",
    toDate: "",
    photo: "",
  });

  return (
    <WorkerContext.Provider
      value={{
        workerData,
        setWorkerData,
      }}
    >
      {children}
    </WorkerContext.Provider>
  );
}

export default WorkerProvider;