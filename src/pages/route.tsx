import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import UsersList, { userLoader } from "./userList";
import HomePage from "./home";
import AddUserPage, { editUserLoader, saveUserAction } from "./addForm";
import ErrorPage from "./error";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
        loader: userLoader,
      },
      {
        path: "/users",
        element: <UsersList />,
        loader: userLoader,
      },
      {
        path: "/users/new",
        element: <AddUserPage />,
        action: saveUserAction,
      },
      {
        path: "/user/:id/edit",
        element: <AddUserPage />,
        loader: editUserLoader,
        action: saveUserAction,
      },
    ],
  },
]);

export default router;
