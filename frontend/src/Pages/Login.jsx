import { useState } from "react";
import axios from "axios";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const login = async () => {
        try {
            const res = await axios.post(
                "http://localhost:8000/api/token/",
                {
                    username: username,
                    password: password,
                }
            );

            localStorage.setItem(
                "token",
                res.data.access
            );

            alert("Login successful!");
        } catch (error) {
            console.log(error);
            alert("Login failed");
        }
    };

    return (
        <div>
            <h2>Login</h2>

            <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={login}>
                Login
            </button>
        </div>
    );
}

export default Login;