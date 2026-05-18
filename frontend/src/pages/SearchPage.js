import React from "react";

import SearchFilter from "../components/SearchFilter";

function SearchPage() {

    return (

        <div>

            <div className="page-banner search-banner">

                <h1>
                    Employee Search System
                </h1>

                <p>
                    Search employees department wise and
                    analyze workforce distribution.
                </p>

            </div>

            <div className="analytics-grid">

                <div className="analytics-card">

                    <h2>Total Departments</h2>

                    <p>5 Active Departments</p>

                </div>

                <div className="analytics-card">

                    <h2>Top Department</h2>

                    <p>Development Team</p>

                </div>

                <div className="analytics-card">

                    <h2>Top Performer</h2>

                    <p>ABC - Score 95</p>

                </div>

            </div>

            <br />

            <SearchFilter />

        </div>

    );
}

export default SearchPage;