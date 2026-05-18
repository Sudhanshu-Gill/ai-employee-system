import React, { useEffect, useState } from "react";

import axios from "axios";

function EmployeeList({ refresh }) {

    const [employees, setEmployees] = useState([]);

    const fetchEmployees = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(
                "https://ai-employee-backend-tkw0.onrender.com/api/employees",
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            setEmployees(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    useEffect(() => {

        fetchEmployees();

    }, [refresh]);

    const handleDelete = async (id) => {

        try {

            const token = localStorage.getItem("token");

            await axios.delete(
                `https://ai-employee-backend-tkw0.onrender.com/api/employees/${id}`,
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            setEmployees(
                employees.filter(
                    (emp) => emp._id !== id
                )
            );

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="card">

            <h2>Employee List</h2>

            <div className="employee-grid">

                {
                    employees.map((emp) => (

                        <div
                            key={emp._id}
                            className="employee-card"
                        >

                            <div className="employee-top">

                                <div className="avatar">

                                    {
                                        emp.name.charAt(0)
                                    }

                                </div>

                                <div>

                                    <h3>{emp.name}</h3>

                                    <p className="employee-role">
                                        {emp.department}
                                    </p>

                                </div>

                            </div>

                            <div className="employee-info">

                                <p>
                                    <strong>Email:</strong>
                                    {" "}
                                    {emp.email}
                                </p>

                                <p>
                                    <strong>Experience:</strong>
                                    {" "}
                                    {emp.experience} years
                                </p>

                                <p>
                                    <strong>Performance:</strong>
                                    {" "}
                                    {emp.performanceScore}%
                                </p>

                            </div>

                            <div className="skill-container">

                                {
                                    emp.skills.map((skill, index) => (

                                        <span
                                            key={index}
                                            className="skill-badge"
                                        >
                                            {skill}
                                        </span>

                                    ))
                                }

                            </div>

                            <div className="progress-bar">

                                <div
                                    className="progress-fill"
                                    style={{
                                        width:
                                        `${emp.performanceScore}%`
                                    }}
                                >

                                </div>

                            </div>

                            <button
                                className="delete-btn"
                                onClick={() =>
                                    handleDelete(emp._id)
                                }
                            >

                                Delete Employee

                            </button>

                        </div>

                    ))
                }

            </div>

        </div>

    );
}

export default EmployeeList;