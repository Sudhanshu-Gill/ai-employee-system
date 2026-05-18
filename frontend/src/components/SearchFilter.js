import React, { useState } from "react";
import axios from "axios";

function SearchFilter() {

    const [department, setDepartment] = useState("");
    const [employees, setEmployees] = useState([]);

    const handleSearch = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(
                `https://ai-employee-backend-tkw0.onrender.com/api/employees/search?department=${department}`,
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            setEmployees(response.data);

            setDepartment("");

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="card">

            <h2>Search Employee By Department</h2>

            <div className="search-box">

                <input
                    type="text"
                    placeholder="Enter Department"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                />

                <button onClick={handleSearch}>
                    Search
                </button>

            </div>

            {
                employees.map((emp) => (

                    <div key={emp._id} className="employee-card">

                        <h3>{emp.name}</h3>

                        <p><strong>Department:</strong> {emp.department}</p>

                        <p><strong>Performance:</strong> {emp.performanceScore}</p>

                    </div>

                ))
            }

        </div>

    );
}

export default SearchFilter;