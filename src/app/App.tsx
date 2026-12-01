import { RouterProvider } from "react-router/dom";
import router from "./routes";
import useConnectionStore from "../store/useConnectionStore";
import { useEffect } from "react";
import { Navigate, useParams } from "react-router";
export default function App() {
  const { app } = useParams<{ app: string }>();
  const initConnectionListener = useConnectionStore(
    (store) => store.initConnectionListener,
  );
  useEffect(() => {
    const cleanup = initConnectionListener();

    return () => cleanup();
  }, [initConnectionListener]);
  if (app) return <Navigate to="start" />;
  return <RouterProvider router={router} />;
}
