

import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // ✅ Clear all login-related data
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("adminId");
    localStorage.removeItem("admin");

    // ✅ Redirect to login page
    navigate("/login");
  }, [navigate]);

  return null;
};

export default Logout;

