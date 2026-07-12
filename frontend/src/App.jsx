import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import RegistrationDashboard from "./pages/RegistrationDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";
import AIFaceScan from "./pages/AIFaceScan";
import NewRegistration from "./pages/NewRegistration";
import GeneratePass from "./pages/GeneratePass";
import SearchPass from "./pages/SearchPass";
import BlacklistedWorkers from "./pages/BlacklistedWorkers";
import ApprovedPasses from "./pages/ApprovedPasses";
import RejectedPasses from "./pages/RejectedPasses";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />

        <Route
          path="/registration-dashboard"
          element={<RegistrationDashboard />}
        />

        <Route
          path="/manager-dashboard"
          element={<ManagerDashboard />}
        />

        <Route
          path="/ai-face-scan"
          element={<AIFaceScan />}
        />

        <Route
          path="/new-registration"
          element={<NewRegistration />}
        />

        <Route
          path="/generate-pass"
          element={<GeneratePass />}
        />
        <Route
          path="/search-pass"
          element={<SearchPass />}
        />
        <Route
          path="/blacklisted-workers"
          element={<BlacklistedWorkers />}
        />
        <Route
          path="/approved-passes"
          element={<ApprovedPasses />}
        />
        <Route
          path="/rejected-passes"
          element={<RejectedPasses />}
        />


      </Routes>

      
    </BrowserRouter>
  );
}

export default App;