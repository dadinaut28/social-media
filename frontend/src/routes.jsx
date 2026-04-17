import App from "./App.jsx";
import { Profile } from "./pages/Profile.jsx";
import { Home } from "./pages/Home.jsx";
import { Login } from "./pages/Login.jsx";
import { Register } from "./pages/Register.jsx";
import { ProfilePicture } from "./pages/ProfilePicture.jsx";
import { Suggests } from "./pages/Suggests.jsx";
import { Invitations } from "./pages/Invitations.jsx";
import { Post } from "./pages/Post.jsx";
import { ErrorPage } from "./components/ErrorPage.jsx";
import { User } from "./pages/User.jsx";
import { Friends } from "./pages/Friends.jsx";

export const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "profile",
        element: <Profile />,
      },

      {
        path: "profile/picture",
        element: <ProfilePicture />,
      },
      {
        path: "suggests",
        element: <Suggests />,
      },
      {
        path: "invitations",
        element: <Invitations />,
      },
      {
        path: "posts/:postId",
        element: <Post />,
      },
      {
        path: "/users/:id",
        element: <User />,
      },
      {
        path: "/friends",
        element: <Friends />,
      },
    ],
  },
  {
    path: "login",
    element: <Login />,
  },
  {
    path: "register",
    element: <Register />,
  },
];
