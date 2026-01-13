import { createBrowserRouter } from "react-router-dom";
import App from "../../App";
import Login from "./../login/loginForm/Login";
import LostPassword from "./../login/lostPassword/LostPassword";
import NewPassword from "../login/newPassword/NewPassword";
import SplashScreen from "../splashScreen/SplashScreen";

let routes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/lostPassword",
        element: <LostPassword />,
      },
      {
        path: "/newPassword",
        element: <NewPassword />,
      },
    ],
  },
]);

export default routes;
