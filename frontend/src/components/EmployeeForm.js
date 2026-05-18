import React, { useState } from "react";
import axios from "axios";

function EmployeeForm({ refresh, setRefresh }) {

    const [employee, setEmployee] = useState({
        name: "",
        email: "",
        department: "",
        skills: "",
        performanceScore: "",
        experience: ""
    });

    const handleChange = (e) => {

        setEmployee({
            ...employee,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const token = localStorage.getItem("token");

            const response = await axios.post(
                "https://ai-employee-backend-tkw0.onrender.com/api/employees",
                {
                    ...employee,
                    skills: employee.skills
                        .split(",")
                        .map((skill) => skill.trim())
                },
                {
                    headers: {
                        Authorization: token
                    }
                }
            );

            alert(response.data.message);

            setEmployee({
                name: "",
                email: "",
                department: "",
                skills: "",
                performanceScore: "",
                experience: ""
            });

            setRefresh(!refresh);

        } catch (error) {

            console.log(error.response);

            alert(
                error.response?.data?.message ||
                "Error adding employee"
            );

        }

    };

    return (

        <div className="card">

            <h2>Add Employee</h2>

            <form
                onSubmit={handleSubmit}
                className="form-container"
            >

                <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    value={employee.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={employee.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="department"
                    placeholder="Enter Department"
                    value={employee.department}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="skills"
                    placeholder="React, Node.js"
                    value={employee.skills}
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="performanceScore"
                    placeholder="Performance Score"
                    value={employee.performanceScore}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="experience"
                    placeholder="Experience"
                    value={employee.experience}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Add Employee
                </button>

            </form>

        </div>

    );
}

export default EmployeeForm;