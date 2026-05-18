import React, { useState } from "react";
import axios from "axios";

function AIRecommendation() {

    const [employee, setEmployee] = useState({
        name: "",
        department: "",
        skills: "",
        performanceScore: "",
        experience: ""
    });

    const [recommendation, setRecommendation] = useState("");

    const handleChange = (e) => {

        setEmployee({
            ...employee,
            [e.target.name]: e.target.value
        });

    };

    const handleAI = async () => {

        try {

            const response = await axios.post(
                "https://ai-employee-backend-tkw0.onrender.com/api/ai/recommend",
                {
                    ...employee,
                    skills: employee.skills.split(",")
                }
            );

            setRecommendation(response.data.recommendation);

            setEmployee({
                name: "",
                department: "",
                skills: "",
                performanceScore: "",
                experience: ""
            });

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="card">

            <h2>AI Recommendation System</h2>

            <div className="form-container">

                <input
                    type="text"
                    name="name"
                    placeholder="Employee Name"
                    value={employee.name}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="department"
                    placeholder="Department"
                    value={employee.department}
                    onChange={handleChange}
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
                />

                <input
                    type="number"
                    name="experience"
                    placeholder="Experience"
                    value={employee.experience}
                    onChange={handleChange}
                />

                <button onClick={handleAI}>
                    Generate AI Recommendation
                </button>

            </div>

            <div className="ai-box">

                <h3>AI Response</h3>

                <p>{recommendation}</p>

            </div>

        </div>

    );
}

export default AIRecommendation;