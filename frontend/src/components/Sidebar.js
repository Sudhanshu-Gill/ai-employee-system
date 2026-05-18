import React from "react";

import {
    FaHome,
    FaUsers,
    FaSearch,
    FaRobot,
    FaSignOutAlt
} from "react-icons/fa";

function Sidebar({
    activePage,
    setActivePage,
    handleLogout
}) {

    return (

        <div className="sidebar">

            <h2 className="logo">
                AI EMS
            </h2>

            <button
                className={activePage === "dashboard" ? "active" : ""}
                onClick={() => setActivePage("dashboard")}
            >
                <FaHome /> Dashboard
            </button>

            <button
                className={activePage === "employees" ? "active" : ""}
                onClick={() => setActivePage("employees")}
            >
                <FaUsers /> Employees
            </button>

            <button
                className={activePage === "search" ? "active" : ""}
                onClick={() => setActivePage("search")}
            >
                <FaSearch /> Search
            </button>

            <button
                className={activePage === "ai" ? "active" : ""}
                onClick={() => setActivePage("ai")}
            >
                <FaRobot /> AI Insights
            </button>

            <button
                className="logout-btn"
                onClick={handleLogout}
            >
                <FaSignOutAlt /> Logout
            </button>

        </div>

    );
}

export default Sidebar;