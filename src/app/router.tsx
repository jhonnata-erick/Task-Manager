import { createBrowserRouter } from "react-router";
import OnlineWrapper from "./OnlineWrapper";
import Start from "./routes/Start";
import Offline from "./routes/Offline";
import Application from "./routes/app/Application";
import { Workspace } from "./routes/app/Workspace";
import { Board } from "./routes/app/Board";
import { TabManager } from "../features/workspaces/components/TabManager";
import Signup from "./routes/auth/Signup";
const router = createBrowserRouter([
  {
    element: <OnlineWrapper />,
    children: [
      { path: "/", element: <Start /> },
      { path: "/start", element: <Start /> },
      { path: "/signup", element: <Signup /> },
      {
        path: "app",
        element: <Application />,
        children: [
          {
            path: ":projectId",
            element: <Workspace />,
            children: [
              {
                path: "board",
                element: <Board />,
                children: [
                  {
                    path: ":tab",
                    element: <TabManager />,
                  },
                ],
              },
            ],
          },
        ],
      },
      { path: "*", element: <>Not exists</> },
      { path: "/notFound", element: <>Not exists</> },
    ],
  },
  { path: "/offline", element: <Offline /> },
]);

export default router;
