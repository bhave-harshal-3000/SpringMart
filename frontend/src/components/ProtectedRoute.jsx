import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import AppContext from "../Context/Context";

const ProtectedRoute = ({ element }) => {
  const { isAuthenticated } = useContext(AppContext);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return element;
};

export default ProtectedRoute;
