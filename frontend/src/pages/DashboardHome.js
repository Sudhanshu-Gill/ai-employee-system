import React from "react";

function DashboardHome() {

    return (

        <div>

            <div className="dashboard-header">

                <h1>
                    Welcome to AI Employee Dashboard
                </h1>

                <p>
                    Manage employees and generate AI insights.
                </p>

            </div>

            <div className="stats-grid">

                <div className="stats-card">
                    <h2>Employee Analytics</h2>
                    <p>Track employee performance.</p>
                </div>

                <div className="stats-card">
                    <h2>AI Insights</h2>
                    <p>Generate smart recommendations.</p>
                </div>

                <div className="stats-card">
                    <h2>Department Search</h2>
                    <p>Filter employees easily.</p>
                </div>

            </div>

        </div>

    );
}

export default DashboardHome;