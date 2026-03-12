
import { Navigate } from "react-router-dom";

const ProtectedStudentRoute = ({ children }) => {
  const student = JSON.parse(localStorage.getItem("student"));

  if (!student) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedStudentRoute;
