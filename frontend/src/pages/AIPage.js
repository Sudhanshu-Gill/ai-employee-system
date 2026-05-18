import React from "react";

import AIRecommendation from "../components/AIRecommendation";

function AIPage() {

    return (

        <div>

            <div className="page-banner ai-banner">

                <h1>
                    AI Workforce Insights
                </h1>

                <p>
                    Generate smart AI recommendations
                    for employee growth and performance.
                </p>

            </div>

            <div className="analytics-grid">

                <div className="analytics-card ai-card">

                    <h2>AI Accuracy</h2>

                    <p>98.2%</p>

                </div>

                <div className="analytics-card ai-card">

                    <h2>Promotion Predictions</h2>

                    <p>12 Employees Recommended</p>

                </div>

                <div className="analytics-card ai-card">

                    <h2>Skill Gap Detection</h2>

                    <p>AI Based Analysis Enabled</p>

                </div>

            </div>

            <br />

            <AIRecommendation />

        </div>

    );
}

export default AIPage;