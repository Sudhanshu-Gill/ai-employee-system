const axios = require("axios");

const getRecommendation = async (req, res) => {

    try {

        const employeeData = req.body;

        const prompt = `
        Give employee performance analysis.

        Employee Details:
        Name: ${employeeData.name}
        Department: ${employeeData.department}
        Skills: ${employeeData.skills}
        Performance Score: ${employeeData.performanceScore}
        Experience: ${employeeData.experience}

        Give:
        1. Promotion Recommendation
        2. Training Suggestion
        3. Improvement Feedback
        `;

        const response = await axios.post(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                model: "openai/gpt-3.5-turbo",
                messages: [
                    {
                        role: "user",
                        content: prompt
                    }
                ]
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
                    "Content-Type": "application/json"
                }
            }
        );

        res.status(200).json({
            recommendation: response.data.choices[0].message.content
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    getRecommendation
};