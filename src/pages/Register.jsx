import React, { useState } from "react";
import { registerUser } from "../services/auth";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = (event) => {
    event.preventDefault();
    registerUser({fullName, email, password}).then(()=>navigate('/login'))
  }
  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6">create new accout</h1>
      <form
      onSubmit={handleSubmit}
      >
        <input type="text" placeholder="fullname" onChange={(e) => setFullName(e.target.value)} />
        <input type="text" placeholder="email" onChange={(e) => setEmail(e.target.value)} />
        <input type="text" placeholder="password" onChange={(e) => setPassword(e.target.value)} />
        <button type="submit">register</button>
      </form>
    </div>
  )
}

export default Register;
