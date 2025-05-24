import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import AddTask from "../Pages/AddTask";
import BrowseTasks from "../Pages/BrowseTasks";
import MyPostedTasks from "../Pages/MyPostedTasks";
import TaskDetails from "../Pages/TaskDetails";
import UpdateTask from "../Pages/UpdateTask";
import RootLayout from "./../RootLayout/RootLayout";
import AuthLayout from "./../RootLayout/AuthLayout";
import Login from "./../Pages/Login";
import Register from "./../Pages/Register";
import NotFound from "../Pages/NotFound";
import PrivateRoute from "./PrivateRoute";
import ViewBids from "../Pages/ViewBids";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { path: "/", Component: Home },
      {
        path: "/add-task",
        element: (
          <PrivateRoute>
            <AddTask />
          </PrivateRoute>
        ),
      },
      {
        path: "/browse-tasks",
        Component: BrowseTasks,
      },
      {
        path: "/my-posted-tasks",
        element: (
          <PrivateRoute>
            <MyPostedTasks />
          </PrivateRoute>
        ),
      },
      {
        path: "/task/:id",
        element: (
          <PrivateRoute>
            <TaskDetails />
          </PrivateRoute>
        ),
      },
      {
        path: "/task/:id/bids",
        element: (
          <PrivateRoute>
            <ViewBids />
          </PrivateRoute>
        ),
      },
      {
        path: "/update-task/:id",
        element: (
          <PrivateRoute>
            <UpdateTask />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: "/auth",
    Component: AuthLayout,
    children: [
      { path: "/auth/login", Component: Login },
      { path: "/auth/register", Component: Register },
    ],
  },
  {
    path: "*",
    Component: NotFound,
  },
]);
