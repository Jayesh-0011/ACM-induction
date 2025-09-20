import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CompanyProvider } from "./hooks/CompanyContext";
import PrivateRoute from "./routes/PrivateRoute";
import Home from "./pages/home/Home";
import InternLogin from "./pages/Login/Login";
import Admin from "./pages/Admin";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Intern from "./pages/register/Intern";
import Companyreg from "./pages/register/Companyreg";
import Company from "./pages/Login/Company";
import Internships from "./pages/InternshipsView/Internships";
import CompDash from "./pages/Company-Dashboard/CompDash";
import CompDashProfile from "./pages/Company-Profile/CompDashProfile";
import InternDashboard from "./pages/Intern-Dashboard/InternDashboard";
import UploadResume from "./pages/Intern-Dashboard/UploadResume";
import Applied from "./pages/Applied/Applied";
import InternshipApplicatiojns from "./pages/InternshipAppli/InternshipApplicatiojns";

function App() {
  return (
    <AuthProvider>
      <CompanyProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/intern-login" element={<InternLogin />} />
            <Route path="/company-login" element={<Company />} />
            <Route path="/intern-register" element={<Intern />} />
            <Route path="/company-register" element={<Companyreg />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/internships" element={<Internships />} />

            <Route
              path="/company-dashboard"
              element={
                <PrivateRoute role="company">
                  <CompDash />
                </PrivateRoute>
              }
            />
            <Route
              path="/internship-applicants"
              element={
                <PrivateRoute role="company">
                  <InternshipApplicatiojns />
                </PrivateRoute>
              }
            />
            <Route
              path="/company-dashboard/profile"
              element={
                <PrivateRoute role="company">
                  <CompDashProfile />
                </PrivateRoute>
              }
            />
            <Route
              path="/intern-dashboard"
              element={
                <PrivateRoute role="intern">
                  <InternDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/internships-applied"
              element={
                <PrivateRoute role="intern">
                  <Applied />
                </PrivateRoute>
              }
            />
            <Route
              path="/upload-resume"
              element={
                <PrivateRoute role="intern">
                  <UploadResume />
                </PrivateRoute>
              }
            />

            <Route
              path="/admin"
              element={
                <PrivateRoute role="admin">
                  <Admin />
                </PrivateRoute>
              }
            />
          </Routes>
        </BrowserRouter>
      </CompanyProvider>
    </AuthProvider>
  );
}

export default App;
