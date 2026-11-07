import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminLayout from "./layouts/AdminLayout";
import Dashboard from './pages/Dashboard/Dashboard';
import Clients from "./pages/Clients/Clients";
import Sidebar from "./components/Sidebar/Sidebar";
import Agents from "./pages/Agents/Agents";
import Pipeline from "./pages/Pipeline/Pipeline";
//import CustomerInfoSection from "./components/forms"
//import SettingsPage from "./pages/SettingsPage";



function LeadsPage() {
  return <div >Leads Page</div>;
}

function SettingsPage() {
  return <div>SettingsPage</div>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/Dashboard" element={<Dashboard />} />
        <Route path="/Clients" element={<Clients />} />
        <Route path="/SettingsPage" element={<SettingsPage />} />
        <Route path="/Agents" element={<Agents />} />
        <Route path="/Pipeline" element={<Pipeline />} />
        <Route path="/" element={
          <AdminLayout>
            <LeadsPage />
            <Dashboard />
            <Clients />
          </AdminLayout>} />
      </Routes>
    </BrowserRouter>
  );
}

