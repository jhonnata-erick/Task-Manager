import useWorkspaceStore from "../../store/useWorkspaceStore";
import KanbanBoard from "./components/KanbanBoard";
import { type StatusesArray, type TasksArray } from "../../types/workspace";

export const Kanban = () => {
  const taskList = useWorkspaceStore((project) => project.tasks);
  const statusList = useWorkspaceStore((project) => project.statuses);
  const workspaceTitle = useWorkspaceStore(
    (workspace) => workspace.workspaceName,
  );
  const projectTitle = useWorkspaceStore().title;

  const kanban = buildKanbanFromProject({ statusList, taskList });
  return (
    <KanbanBoard
      kanbanTree={kanban}
      boardName={`${workspaceTitle}/${projectTitle}`}
    />
  );
};

function buildKanbanFromProject({
  statusList,
  taskList,
}: {
  statusList: StatusesArray;
  taskList: TasksArray;
}) {
  return statusList.map((column) => ({
    ...column,
    tasks: column.tasks
      .map((taskId) => taskList.find((task) => task.id === taskId))
      .filter((und) => und !== undefined),
  }));
}
