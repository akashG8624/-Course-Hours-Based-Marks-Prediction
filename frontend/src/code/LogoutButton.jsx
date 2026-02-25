import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Logout.css";

export default function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    const access = localStorage.getItem("access_token");
    const refresh = localStorage.getItem("refresh_token");
    
    try {
      if (access && refresh) {
        await axios.post(
          "http://127.0.0.1:8000/ap/logout/",
          { refresh: refresh },
          {
            headers: {
              Authorization: `Bearer ${access}`,
              "Content-Type": "application/json",
            },
          }
        );
      }
    } catch (err) {
      console.log("Backend logout failed → doing local logout");
    }

  
    navigate("/login");
  };

  return (
    <button className="logout-btn" onClick={handleLogout}>
      Logout
    </button>
  );
}
