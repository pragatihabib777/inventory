"use client";
import { useState } from "react";

export default function Login() {
  const [form,setForm]=useState({ email:"", password:"" });

  const handleSubmit = async (e)=>{
    e.preventDefault();

    const res = await fetch("/api/auth/login",{
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body: JSON.stringify(form)
    });

    const data = await res.json();
    localStorage.setItem("token", data.token);
    alert("Logged In!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>product</h2>
      <input placeholder="Email"
        onChange={e=>setForm({...form,email:e.target.value})}/>
      <input type="password" placeholder="Password"
        onChange={e=>setForm({...form,password:e.target.value})}/>
      <button>Login</button>
    </form>
  );
}