import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Header.css";

export default function Header() {
  const [profile, setProfile] = useState(null);
  const navigate = useNavigate();

  // Fetch logged-in user profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("access_token");

        if (!token) {
          navigate("/login");
          return;
        }

        const res = await axios.get("http://127.0.0.1:8000/ap/profile/", {
          headers: {
            Authorization: `Bearer ${token}`, // ✅ required
          },
        });

        setProfile(res.data);
      } catch (err) {
        // token invalid → force logout
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        navigate("/login");
      }
    };

    fetchProfile();
  }, []);

  // Logout function
  const handleLogout = async () => {
    const access = localStorage.getItem("access_token");
    const refresh = localStorage.getItem("refresh_token");
    

    try {
      if (access && refresh) {
        await axios.post(
          "http://127.0.0.1:8000/api/logout/", // ✅ correct URL
          { refresh: refresh },
          {
            headers: {
              Authorization: `Bearer ${access}`, // ✅ REQUIRED
              "Content-Type": "application/json",
            },
          }
        );
      }
    } catch (err) {
      console.log("Logout API failed → clearing local tokens anyway");
    }

    // Always clear tokens
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");

    navigate("/login");
  };

  return (
    <header className="app-header">
      <h2 className="logo">Student Dashboard</h2>

      <div className="header-right">
        {profile && (
          <div className="profile-box">
            <span className="username">{profile.username}</span>
            <span className="email">{profile.email}</span>
          </div>
        )}

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}
