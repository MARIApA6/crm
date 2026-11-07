import React from "react";
import { Link } from 'react-router-dom';
import { FaTachometerAlt, FaUsers, FaUserTie, FaChartLine, FaDigitalTachograph } from 'react-icons/fa';
import './Sidebar.css';



export default function Sidebar() {
    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <h2>CRM Markting </h2>
                <p>Admin Portal</p>
            </div>
            <nav className="sidebar-nav">
                <Link to="/Dashboard"><FaUsers />  Dashboard</Link>
                <Link to="/Clients"><FaTachometerAlt />  Clients </Link>
                <Link to="/Agents"> <FaUserTie />  Agents</Link>
                <Link to="/Pipeline"><FaChartLine /> Pipeline</Link>
                <Link to="/SettingsPage"> <FaDigitalTachograph />  Settings</Link>
            </nav>
        </div>
    );
}
