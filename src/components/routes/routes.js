import { createBrowserRouter } from "react-router-dom";
import App from "../../App";
import Login from "./../login/loginForm/Login";
import LostPassword from "./../login/lostPassword/LostPassword";
import NewPassword from "../login/newPassword/NewPassword";
import Registration from "../Registration/Register";
import AddAddress from "../Registration/Addaddress";
import CompanyReady from "../Registration/CompanyReady";
import TaskForm from "../dashboard/taskForm/TaskForm";
import Dashboard from "../dashboard/Dashboard";
import SplashScreen from "./../splashScreen/SplashScreen";
import DashboardLayout from "./../dashboard/dashboardLayout/DashboardLayout";
import DisplaySingleTask from "./../dashboard/singleTask/DisplaySingleTask";
import InternalTaskBoard from "./../dashboard/internalTaskBoard/internalTaskBoard";
import TaskMarketPLace from "../dashboard/taskMarketPlace/taskMarketPlace";
import Active from "../dashboard/internalTaskBoard/active/Active";
import DueToday from "../dashboard/internalTaskBoard/dueToday/DueToday";
import OverDue from "../dashboard/internalTaskBoard/overdue/OverDue";
import CompletedToday from "../dashboard/internalTaskBoard/completedToday/CompletedToday";
import UnderReview from "./../dashboard/internalTaskBoard/underReview/UnderReview";

// Settings

import Settings from "../settings/Settings";
import PrivacyPolicy from "../settings/privacyPolicy/PrivacyPolicy";
import HelpAndSupport from "../settings/HelpAndSupport";
import TermsOfService  from "../settings/HelpSupport/TermsOfService";
import EnterpriseTrustCompliance from "../settings/HelpSupport/EnterpriseTrustCompliance";

let routes = createBrowserRouter([
  {
    path: "/",
    element: <SplashScreen />,
  },
  {
    path: "/app",
    element: <App />,
    children: [
      {
        index: true,
        element: <Login />,
      },
      {
        path: "lostPassword",
        element: <LostPassword />,
      },
      {
        path: "newPassword",
        element: <NewPassword />,
      },
      {
        path: "Registration",
        element: <Registration />,
      },
      {
        path: "addAddress",
        element: <AddAddress />,
      },
      {
        path: "companyReady",
        element: <CompanyReady />,
      },
      {
        path: "dashboardLayout",
        element: <DashboardLayout />,
        children: [
          {
            index: true,
            element: <Dashboard />,
          },
          {
            path: "taskForm",
            element: <TaskForm />,
          },
          {
            path: "singleTask",
            element: <DisplaySingleTask />,
          },
          {
            path: "internalTaskBoard",
            element: <InternalTaskBoard />,
            children: [
              {
                index: true,
                element: <Active />,
              },
              {
                path: "dueToday",
                element: <DueToday />,
              },
              {
                path: "overdue",
                element: <OverDue />,
              },
              {
                path: "completedDue",
                element: <CompletedToday />,
              },
              {
                path: "underReview",
                element: <UnderReview />,
              },
            ],
          },
          {
            path: "taskMarketPlace",
            element: <TaskMarketPLace />,
          },

          // Settings

          {
          path: "settings",
          element: <Settings />,
        },

        {
          path :"privacyPolicy",
          element: <PrivacyPolicy />,
        },

        {
          path : "helpSupport",
          element: <HelpAndSupport />,
        },
        
          {
            path: "termsOfService",
            element: <TermsOfService />,
          },

          {
            path: "enterpriseTrustCompliance",
            element: <EnterpriseTrustCompliance />,
          },

        
        ],
      },
    ],
  },
]);

export default routes;
