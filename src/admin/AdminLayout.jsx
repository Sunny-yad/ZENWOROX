
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import AdminDashboard from "./AdminDashboard";
import Projects from "./Projects";
import "./admin.css";
import Services from "./Services";

function AdminLayout() {
  const [activePage, setActivePage] = useState("Overview");

  return (
    <div className="admin-layout">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="admin-main">
        <Topbar activePage={activePage} />

        <div className="admin-content">

          {activePage === "Overview" && (
            <AdminDashboard />
          )}

          {activePage === "Projects" && (
  <Projects />
)}

{activePage === "Services" && (
  <Services />
)}

{activePage !== "Overview" &&
  activePage !== "Projects" &&
  activePage !== "Services" && (
    <div className="admin-page-placeholder">
      <h2>{activePage}</h2>
      <p>This section is coming soon.</p>
    </div>
  )}

        </div>
      </main>
    </div>
  );
}

export default AdminLayout;
