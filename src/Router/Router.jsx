import { createBrowserRouter, RouterProvider } from "react-router";
import RootLayout from "../RootLayout/RootLayout";
import AuthLayout from "../RootLayout/AuthLayout";
import Login from "../Pages/Login";
import Register from "../Pages/Register";

export const router = createBrowserRouter([
    {
    path: "/",
    Component: RootLayout,
    // children: [
    //   {
    //     path: "/",
    //     Component: Home,
    //   },
    //   {
    //     path: "/bills",
    //     element: <PrivateRoute><Bills/></PrivateRoute>,
    //     loader: () => fetch("/data.json"),
    //   },
    //   {
    //     path: "/bills/:id",
    //     Component: BillDetails,
    //     loader: () => fetch("/data.json").then(res => res.json()),
    //   },
    //   {
    //     path: "/profile",
    //     element: <PrivateRoute><Profile/></PrivateRoute>
    //   },
    //   {
    //     path: "/profile/update",
    //     Component: UpdateProfile,
    //   },
    // ],
  },
  {
    path: "/auth",
    Component: AuthLayout,
    children: [
      {
        path: "/auth/login",
        Component: Login,
      },
      {
        path: "/auth/register",
        Component: Register,
      },
    ],
  },
]);
