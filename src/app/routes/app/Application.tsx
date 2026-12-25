import { Navigate, Outlet, useParams } from "react-router";
import AppViewLayout from "../../../components/layout/app/AppViewLayout";
import getDBfromLocalStorage from "../../../utils/GetDatabase";
export default function App() {
  const { projectId } = useParams<{
    projectId: string;
  }>();
  if (!projectId) {
    const database = getDBfromLocalStorage();
    if (database) {
      const projectsKeys = Object.keys(database.projects);
      return projectsKeys.length === 0 ? (
        <Navigate to="/start" />
      ) : (
        <Navigate
          to={`/app/${projectsKeys[0]}/board/overview`}
          relative="route"
        />
      );
    }
    return <Navigate to="/start" />;
  }

  console.log("app");

  if (!location.href.split(projectId)[1].includes("board"))
    return <Navigate to={`${projectId}/board/overview`} />;
  return (
    <AppViewLayout>
      <Outlet />
    </AppViewLayout>
  );
}
