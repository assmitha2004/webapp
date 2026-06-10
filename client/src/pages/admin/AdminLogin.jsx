import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      email: "",
      password: "",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const { data } =
        await axios.post(
          "http://localhost:5000/api/auth/login",
          formData
        );

      // SAVE TOKEN

      localStorage.setItem(
        "adminToken",
        data.token
      );

      navigate("/admin");

    } catch (error) {

      console.log(error);

      alert("Invalid Credentials");
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">

      <div className="bg-[#111] border border-white/10 rounded-3xl p-8 w-full max-w-md">

        <h1 className="text-4xl text-yellow-500 font-bold mb-8 text-center">
          Admin Login
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full bg-black border border-white/10 rounded-xl px-4 py-4 text-white"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full bg-black border border-white/10 rounded-xl px-4 py-4 text-white"
          />

          <button
            type="submit"
            className="w-full bg-yellow-500 hover:bg-yellow-600 transition py-4 rounded-xl text-black font-bold"
          >
            Login
          </button>

        </form>

      </div>

    </div>
  );
};

export default AdminLogin;