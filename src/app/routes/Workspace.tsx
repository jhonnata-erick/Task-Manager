import { useEffect } from "react";
import useWorkspaceStore from "../../store/useWorkspaceStore";
import { Outlet, useNavigate, useParams } from "react-router";
import { workspaceIdSchema } from "../../types/workspace";

export const Workspace = () => {
  const { workspaceId, projectId } = useParams<{
    workspaceId: string;
    projectId: string;
  }>();
  const navigate = useNavigate();
  const setWorkspaceData = useWorkspaceStore(
    (s) => s.application.setWorkspaceData,
  );
  const setProjectId = useWorkspaceStore().application.setProjectId;

  useEffect(() => {
    try {
      const id = workspaceIdSchema.parse(workspaceId);
      setProjectId(projectId);
      setWorkspaceData(id);
    } catch {
      navigate("/notFound");
    }
  }, [setWorkspaceData, setProjectId, projectId, workspaceId, navigate]);
  console.log("workspace");
  return <Outlet />;
};
