import { createBrowserRouter } from "react-router-dom";
import App from "../../App";
import Login from "./../login/loginForm/Login";
import LostPassword from "./../login/lostPassword/LostPassword";
import NewPassword from "../login/newPassword/NewPassword";
import SplashScreen from "../splashScreen/SplashScreen";
import Registration from "../Registration/Register";
import AddAddress from "../Registration/Addaddress";
import CompanyReady from "../Registration/CompanyReady";
import TaskMarketPlace from "../taskMarketPlace/taskMarketPlace";
import internalTaskBoard from "../taskMarketPlace/internalTaskBoard";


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
      {
        path: "/Registration",
        element: <Registration />,
      },
      {
        path: "/addAddress",
        element:<AddAddress />
      },
      {
        path:"/companyReady",
        element:<CompanyReady />
      },
      {
        path: "/taskMarketPlace",
        element: <TaskMarketPlace />
      },
      {
        path: "/internalTaskBoard",
        element:<internalTaskBoard />
      }
      
    ],
  },
]);

export default routes;
