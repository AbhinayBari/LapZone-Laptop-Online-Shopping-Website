
import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Signup() {

    const [signupInfo, setSignupInfo] = useState({
        username: "",
        email: "",
        password: ""
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;

        setSignupInfo({
            ...signupInfo,
            [name]: value
        });
    };

    const handleSignup = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                "https://lapzone-laptop-online-shopping-website.onrender.com",
                signupInfo
            );

            localStorage.setItem("token", response.data.token);

            alert(response.data.message);

            navigate("/laptops");

        } catch (error) {
            alert(
                error.response?.data?.message || "Signup failed"
            );
        }
    };

    return (
        <div className="auth-container">

            <form onSubmit={handleSignup} className="auth-form">

                <h2>Create Account</h2>

                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={signupInfo.username}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={signupInfo.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={signupInfo.password}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Sign Up
                </button>

                <p>
                    Already have an account?
                    <Link to="/login"> Login</Link>
                </p>

            </form>

        </div>
    );
}

export default Signup;
