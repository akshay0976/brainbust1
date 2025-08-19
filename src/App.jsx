// src/App.jsx
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import Dashboard from "./pages/Dashboard";
import FormViewerPage from "./pages/FormViewerPage";
import FormBuilderPage from "./pages/FormBuilderPage";
import LoginCallback from "./pages/LoginCallback";

// Simple shell header so we don't depend on a Navbar component file
const Shell = ({ children }) => (
  <div className="container">
    <header className="toolbar" style={{ justifyContent: "space-between", marginBottom: "1rem" }}>
      <nav className="toolbar" style={{ gap: ".75rem" }}>
        <Link className="badge" to="/">Dashboard</Link>
        <Link className="badge" to="/form-builder">Form Builder</Link>
        <Link className="badge" to="/form/demo-123">Demo Form</Link>
      </nav>
      <span className="badge">Airtable Form Builder</span>
    </header>
    {children}
  </div>
);

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Shell>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/form/:id" element={<FormViewerPage />} />
            <Route path="/form-builder" element={<FormBuilderPage />} />
            <Route path="/auth/callback" element={<LoginCallback />} />
          </Routes>
        </Shell>
      </BrowserRouter>
    </AuthProvider>
  );
}
