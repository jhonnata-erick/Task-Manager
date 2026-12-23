import { useEffect } from "react";
import useWorkspaceStore from "../../../store/useWorkspaceStore";
import { Outlet, useNavigate, useParams } from "react-router";
import { projectIdSchema } from "../../../types/workspace";

export const Workspace = () => {
  const { projectId } = useParams<{
    projectId: string;
  }>();
  const navigate = useNavigate();
  const setWorkspaceData = useWorkspaceStore(
    (s) => s.application.setWorkspaceData,
  );

  useEffect(() => {
    try {
      const id = projectIdSchema.parse(projectId);
      setWorkspaceData(id);
    } catch (error) {
      if (error === "404") {
        navigate("/notFound");
      } else navigate("/start");
    }
  }, [setWorkspaceData, projectId, navigate]);
  console.log("workspace");
  return <Outlet />;
};
