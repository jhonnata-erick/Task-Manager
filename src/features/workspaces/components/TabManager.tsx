import { Navigate, useParams } from "react-router";
import { Kanban } from "../../kanban/Kanban";
import { viewsSchema } from "../../../types/workspace";

export const TabManager = () => {
  const { tab } = useParams<{ tab: string }>();
  const view = viewsSchema.safeParse(tab).data;
  if (!view) return <Navigate to="/notFound" />;

  if (tab === "kanban") return <Kanban />;
  return <>WIP</>;
};
