import React from "react";
import './Header.css';

export default function Header() {
    return (
        <header className="header">
            <div className="left">
                <h1>Admin Dashboard</h1>
                <p>Overview of your marketing business performance</p>
            </div>
            <div className="right">

                <div className="header-user">
                    <img src="https://i.pravatar.cc/40" alt="User Avatar" className="avatar" />
                    <div>
                        <strong>Maria </strong><br />
                        <small>Admin</small>
                    </div>
                </div>
                <button className="button-60">Logout</button>
            </div>

        </header>
    );
}

// לבדוק אולי צריך  איצ גדולה בתוך הפונקציה 