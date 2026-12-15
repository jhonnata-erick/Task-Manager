import { useParams } from "react-router";
import useWorkspaceStore from "../../store/useWorkspaceStore";
import KanbanBoard from "./components/KanbanBoard";
import {
  projectIdSchema,
  type Project,
  type StatusesArray,
  type TasksArray,
} from "../../types/workspace";

export const Kanban = () => {
  const { projectId } = useParams<{ projectId: string }>();

  const projects = useWorkspaceStore((workspace) => workspace.projects);
  const taskList = useWorkspaceStore((workspace) => workspace.tasks);
  const statusList = useWorkspaceStore((workspace) => workspace.statuses);
  const workspaceTitle = useWorkspaceStore((workspace) => workspace.title);

  const idParseResult = projectIdSchema.safeParse(projectId);
  const id = idParseResult.data;
  const project = id ? projects[id] : undefined;

  if (!project) {
    const kanban = buildGlobalKanban({ statusList, taskList });
    return <KanbanBoard kanbanTree={kanban} boardName={workspaceTitle} />;
  }
  const kanban = buildKanbanFromProject({ project, statusList, taskList });
  return (
    <KanbanBoard
      kanbanTree={kanban}
      boardName={`${workspaceTitle}/${project.title}`}
    />
  );
};

function buildGlobalKanban({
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
      .filter((task): task is NonNullable<typeof task> => task !== undefined),
  }));
}

function buildKanbanFromProject({
  project,
  statusList,
  taskList,
}: {
  project: Project;
  statusList: StatusesArray;
  taskList: TasksArray;
}) {
  const tasks = Object.values(taskList).filter((task) =>
    project.tasks.includes(task.id),
  );
  const statuses = Object.values(statusList).filter((status) =>
    project.statuses.includes(status.id),
  );
  return statuses.map((column) => ({
    ...column,
    tasks: tasks.filter((task) => column.tasks.includes(task.id)),
  }));
}
