import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const GoogleAuthSuccess = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const token = params.get("token");
    const role = params.get("role");
    const userId = params.get("userId");

    if (token) {
      localStorage.setItem("token", token);
      localStorage.setItem("userId", userId);
      localStorage.setItem("role", role);

      if (role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        // You can fetch more details if needed
        navigate('/student/dashboard');
      }
    }
  }, [params, navigate]);

  return <div>Redirecting...</div>;
};

export default GoogleAuthSuccess;
