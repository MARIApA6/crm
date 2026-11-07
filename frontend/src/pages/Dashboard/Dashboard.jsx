import React from 'react';
import './Dashboard.css';

export default function Dashboard() {
    return (
        <div className="dashboard">
            <h1>Dashboard</h1>
            <div className="dashboard-cards">
                <div className="card">
                    <h3>Total Customers</h3>
                    <p className="big">6</p>
                    <span className="positive">+33.3% conversion</span>
                </div>
                <div className="card">
                    <h3>Total Revenue</h3>
                    <p className="big">$275,000</p>
                    <span>2 active clients</span>
                </div>
                <div className="card">
                    <h3>Hot Prospects</h3>
                    <p className="big">2</p>
                    <span className="alert">Ready to convert</span>
                </div>
                <div className="card">
                    <h3>Active Agents</h3>
                    <p className="big">3</p>
                    <span>Sales team</span>
                </div>
            </div>

            <div className="dashboard-charts">
                <div className="chart-card">
                    <h3>Customer Pipeline</h3>
                    <img src="https://via.placeholder.com/400x200?text=Pipeline+Chart" alt="Pipeline" />
                </div>
                <div className="chart-card">
                    <h3>Top Agents Performance</h3>
                    <ul>
                        <li>
                            <strong>sarah.johnson@company.com</strong>
                            <span>2 closed deals - $135,000 revenue</span>
                        </li>
                        <li>
                            <strong>mike.chen@company.com</strong>
                            <span>0 closed deals - $0 revenue</span>
                        </li>
                        <li>
                            <strong>emma.wilson@company.com</strong>
                            <span>0 closed deals - $0 revenue</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
