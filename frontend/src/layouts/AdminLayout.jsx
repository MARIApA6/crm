import React from "react";
import Sidebar from "../components/Sidebar/Sidebar";
import Header from "./Header";
import './AdminLayout.css';


export default function AdminLayout({ children }) {
    return (
        <div className="admin-layout">
            <Header />
            <div className="admin-body">
                <Sidebar />
                <main className="admin-content">
                    {children}
                </main>
            </div>
        </div>
    );
}
