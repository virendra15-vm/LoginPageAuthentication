import axios from "axios";
import { useState } from "react";
import { useNavigate, Link  } from "react-router-dom";

export default function Login() {
  const [data, setData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const login = async () => {
    if (!data.email || !data.password) {
      alert("Please enter email and password");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/login",
        data
      );

      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");

    } catch (error) {
      if (error.response?.data?.message === "User not registered") {
        alert("User not registered. Please sign up.");
        navigate("/register");
      } else if (error.response?.data?.message === "Invalid password") {
        alert("Wrong password");
      } else {
        alert("Something went wrong");
      }
    }
  };

  return (
    <div style={{ width: "300px", margin: "100px auto" }}>
      <h2>Login</h2>

      <input
        placeholder="Email"
        onChange={e => setData({ ...data, email: e.target.value })}
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={e => setData({ ...data, password: e.target.value })}
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <button
        onClick={login}
        style={{ width: "100%", padding: "8px" }}
      >
        Login
      </button>

      {/* 🔽 SIGN UP LINK */}
      <p style={{ marginTop: "15px", textAlign: "center" }}>
        Don’t have an account?{" "}
        <Link to="/register" style={{ color: "blue" }}>
          Sign Up
        </Link>
      </p>
    </div>
  );
}