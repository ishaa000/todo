import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/layout/outlet";
import HomePage from "../pages/HomePage";
import Today from "../pages/Today";
import Upcoming from "../pages/Upcoming";
import Calendar from "../pages/Calendar";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "today", element: <Today /> },
      { path: "upcoming", element: <Upcoming /> },
      { path: "calendar", element: <Calendar /> },
    ],
  },
]);

export default router;