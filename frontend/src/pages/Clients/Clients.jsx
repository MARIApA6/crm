import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import UserForm from '../../components/forms/UserForm';
import './Clients.css';

export default function CustomersPage() {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('All');

    // Simulated data
    const customers = [
        {
            id: 1,
            name: 'Sarah Johnson',
            company: 'Company A',
            status: 'Customer',
            agent: 'mike.chen@company.com',
            value: '$120,000',
            nextFollowUp: 'Dec 12'
        },
        {
            id: 2,
            name: 'Emma Wilson',
            company: 'Company B',
            status: 'Lead',
            agent: 'sarah.johnson@company.com',
            value: '$50,000',
            nextFollowUp: 'Dec 15'
        },
        // Add real customers data
    ];

    // Filter logic
    const filteredCustomers = customers.filter(c => {
        const matchesFilter = filter === 'All' || c.status === filter;
        const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <div className="customers-page">
            <div className="customers-header">
                <div>
                    <h1>Clients</h1>
                    <p>Manage your customer relationships and pipeline</p>
                </div>
                <button className="add-btn">+ Add Customer</button>
            </div>

            <div className="customers-filters">
                <input
                    type="text"
                    placeholder="Search customers..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <div className="filter-buttons">
                    {['All', 'Lead', 'Prospect', 'Customer', 'Churned'].map(f => (
                        <button
                            key={f}
                            className={filter === f ? 'active' : ''}
                            onClick={() => Navigate("/UserForm")}>
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            <div className="customers-table">
                <h3>Customer List ({filteredCustomers.length})</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Customer</th>
                            <th>Company</th>
                            <th>Status</th>
                            <th>Agent</th>
                            <th>Value</th>
                            <th>Next Follow-up</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredCustomers.map(c => (
                            <tr key={c.id}>
                                <td>{c.name}</td>
                                <td>{c.company}</td>
                                <td>{c.status}</td>
                                <td>{c.agent}</td>
                                <td>{c.value}</td>
                                <td>{c.nextFollowUp}</td>
                                <td>
                                    <button className="action-btn">Edit</button>
                                    <button className="action-btn">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}


