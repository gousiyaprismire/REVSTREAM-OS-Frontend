import React from "react";
import { useNavigate } from "react-router-dom";

const SplashScreen = () => {
  let navigate = useNavigate();
  setTimeout(() => {
    navigate("/app");
  }, 2000);
  return <div>SplashScreen</div>;
};

export default SplashScreen;
