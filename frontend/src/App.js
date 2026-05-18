import React, { useEffect, useState } from "react";

import "./App.css";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Auth from "./components/Auth";

import DashboardHome from "./pages/DashboardHome";
import EmployeePage from "./pages/EmployeePage";
import SearchPage from "./pages/SearchPage";
import AIPage from "./pages/AIPage";

function App() {

  const [refresh, setRefresh] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [activePage, setActivePage] = useState("dashboard");

  useEffect(() => {

    const token = localStorage.getItem("token");

    if (token) {
      setIsLoggedIn(true);
    }

  }, []);

  const handleLogout = () => {

    localStorage.removeItem("token");

    setIsLoggedIn(false);

  };

  if (!isLoggedIn) {

    return (

      <div>

        <Navbar />

        <div className="auth-page">

          <Auth setIsLoggedIn={setIsLoggedIn} />

        </div>

      </div>

    );

  }

  return (

    <div>

      <Navbar />

      <div className="main-layout">

        <Sidebar
          activePage={activePage}
          setActivePage={setActivePage}
          handleLogout={handleLogout}
        />

        <div className="page-content">

          {
            activePage === "dashboard" && (
              <DashboardHome />
            )
          }

          {
            activePage === "employees" && (
              <EmployeePage
                refresh={refresh}
                setRefresh={setRefresh}
              />
            )
          }

          {
            activePage === "search" && (
              <SearchPage />
            )
          }

          {
            activePage === "ai" && (
              <AIPage />
            )
          }

        </div>

      </div>

    </div>

  );
}

export default App;