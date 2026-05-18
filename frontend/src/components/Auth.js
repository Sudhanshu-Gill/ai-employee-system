import React, { useState } from "react";
import axios from "axios";

function Auth({ setIsLoggedIn }) {

    const [isLogin, setIsLogin] = useState(true);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            if (isLogin) {

                const response = await axios.post(
                    "https://ai-employee-backend-tkw0.onrender.com/api/auth/login",
                    {
                        email: formData.email,
                        password: formData.password
                    }
                );

                localStorage.setItem(
                    "token",
                    response.data.token
                );

                setIsLoggedIn(true);

                alert("Login Successful");

            } else {

                const response = await axios.post(
                    "https://ai-employee-backend-tkw0.onrender.com/api/auth/signup",
                    formData
                );

                alert(response.data.message);

                setIsLogin(true);

            }

            setFormData({
                name: "",
                email: "",
                password: ""
            });

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Something went wrong"
            );

        }

    };

    return (

        <div className="auth-card">

            <h2>
                {isLogin ? "Login" : "Signup"}
            </h2>

            <form
                onSubmit={handleSubmit}
                className="form-container"
            >

                {
                    !isLogin && (

                        <input
                            type="text"
                            name="name"
                            placeholder="Enter Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />

                    )
                }

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                <button type="submit">

                    {
                        isLogin
                            ? "Login"
                            : "Signup"
                    }

                </button>

            </form>

            <br />

            <button
                onClick={() => setIsLogin(!isLogin)}
            >

                {
                    isLogin
                        ? "Create New Account"
                        : "Already Have Account?"
                }

            </button>

        </div>

    );
}

export default Auth;