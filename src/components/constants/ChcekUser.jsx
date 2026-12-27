import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { createAuthContext } from "./AuthContext";

const CheckUser = () => {
  let { userData } = useContext(createAuthContext);

  return userData ? <Outlet /> : <Navigate to="/" replace />;
};

export default CheckUser;
