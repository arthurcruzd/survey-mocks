import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CustomerList } from "@/pages/CustomerList";
import { CustomerDashboard } from "@/pages/CustomerDashboard";
import { NewStudy } from "@/pages/NewStudy";
import { NewSurvey } from "@/pages/NewSurvey";
import { SurveyReview } from "@/pages/SurveyReview";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Customer Selection (Screen 1) */}
        <Route path="/" element={<CustomerList />} />

        {/* Customer Dashboard (Screen 5) */}
        <Route path="/customers/:customerId" element={<CustomerDashboard />} />

        {/* New Study Form (Screen 2) */}
        <Route
          path="/customers/:customerId/studies/new"
          element={<NewStudy />}
        />

        {/* Placeholder for existing study detail */}
        <Route
          path="/customers/:customerId/studies/:studyId"
          element={<CustomerDashboard />}
        />

        {/* Add Survey (Screen 3) */}
        <Route
          path="/customers/:customerId/studies/:studyId/surveys/new"
          element={<NewSurvey />}
        />

        {/* Survey Review (Screen 4) */}
        <Route
          path="/customers/:customerId/studies/:studyId/surveys/new/review"
          element={<SurveyReview />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
