
import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Login() {

    const [loginInfo, setLoginInfo] = useState({
        email: "",
        password: ""
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;

        setLoginInfo({
            ...loginInfo,
            [name]: value
        });
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                "https://lapzone-laptop-online-shopping-website.onrender.com",
                loginInfo
            );

            localStorage.setItem("token", response.data.token);

            alert(response.data.message);

            navigate("/laptops");

        } catch (error) {
            alert(
                error.response?.data?.message || "Login failed"
            );
        }
    };

    return (
        <div className="auth-container">

            <form onSubmit={handleLogin} className="auth-form">

                <h2>Welcome Back</h2>

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={loginInfo.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={loginInfo.password}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Login
                </button>

                <p>
                    Don't have an account?
                    <Link to="/signup"> Sign Up</Link>
                </p>

            </form>

        </div>
    );
}

export default Login;
