import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Layout
import DashboardLayout from "./components/layout/DashboardLayout";

// Pages
import CreateAdvancedEvent from './pages/CreateAdvancedEvent/CreateAdvancedEvent';
import OrganizationProfileEdit from './pages/OrganizerProfileEdit';
import GuestImport from "./pages/GuestImport";
import SendEmail from "./pages/MailCampaigns";
import Dashboard from "./components/Dashboard/Dashboard";
import LoginPage from "./pages/LoginPage";
import Email from "./pages/EditableEmailBuilder.jsx";


// Auth
import ProtectedRoute from "./components/ProtectedRoute";

// Context
import { OrganizationProvider } from "./contexts/OrganizationContext";
import Landing from "./pages/LandingPage.jsx";
import Pricing from "./pages/PricingPage.jsx";
import PreMeeting from "./pages/PreMeeting.jsx";
import AboutUs from "./pages/AboutUs.jsx";
import ContactUs from "./pages/ContactUs.jsx";
import Services from "./components/Services/Services.jsx";
import Workflow from "./components/Workflow/Workflow.jsx";



function App() {
  return (
    <OrganizationProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/landing" element={<Landing />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/premeeting" element={<PreMeeting />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />


          {/* Protected Organizer Routes */}
          <Route
            path="/organization"
            element={
              <ProtectedRoute requiredRole="organizer">
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="dashboard" />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="import" element={<GuestImport />} />
            <Route path="create-event/:eventId" element={<CreateAdvancedEvent />} />
            <Route path="organization-profile" element={<OrganizationProfileEdit />} />
            <Route path="send-email" element={<SendEmail />} />
            <Route path="email" element={<Email />} />
            <Route path="services" element={<Services />} />
            <Route path="workflow" element={<Workflow />} />
          </Route>
        </Routes>
      </Router>
    </OrganizationProvider>
  );
}

export default App;
