import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const submit = async () => {
    if (!form.name || !form.email || form.password.length < 6) {
      alert("Please fill all fields (password min 6 chars)");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/register", form);
      alert("Registered successfully");
      navigate("/");
    } catch (error) {
      if (error.response?.data?.message) {
        alert(error.response.data.message);
      } else {
        alert("Registration failed");
      }
    }
  };

  return (
    <div style={{ width: "300px", margin: "100px auto" }}>
      <h2>Sign Up</h2>

      <input
        placeholder="Name"
        onChange={e => setForm({ ...form, name: e.target.value })}
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <input
        placeholder="Email"
        onChange={e => setForm({ ...form, email: e.target.value })}
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={e => setForm({ ...form, password: e.target.value })}
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <button
        onClick={submit}
        style={{ width: "100%", padding: "8px" }}
      >
        Sign Up
      </button>

      {/* 🔽 LOGIN LINK */}
      <p style={{ marginTop: "15px", textAlign: "center" }}>
        Already have an account?{" "}
        <Link to="/" style={{ color: "blue" }}>
          Login
        </Link>
      </p>
    </div>
  );
}