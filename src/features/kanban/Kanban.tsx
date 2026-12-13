import { useParams } from "react-router";
import { useEffect } from "react";
import useWorkspaceStore from "../../store/useWorkspaceStore";
import KanbanBoard from "./render/KanbanBoard";

export const Kanban = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const id = isIdValid(projectId) ? projectId : null;

  useEffect(() => {
    if (!(projectId && isIdValid(projectId))) {
      return;
    }
  }, [projectId]);

  const projects = useWorkspaceStore((workspace) => workspace.projects);
  const taskList = useWorkspaceStore((workspace) => workspace.tasks);
  const statusList = useWorkspaceStore((workspace) => workspace.statuses);

  const project = projects.find((project) => project.id === id);

  const taskMap = new Map(taskList.map((task) => [task.id, task]));

  if (!project) {
    const kanbanTree = statusList.map((column) => ({
      ...column,
      tasks: column.tasks
        .map((taskId) => taskMap.get(taskId as `task-${number}`))
        .filter((task): task is NonNullable<typeof task> => task !== undefined),
    }));
    return <KanbanBoard kanbanTree={kanbanTree} />;
  }

  const tasks = project.tasks
    .map((taskId) => taskMap.get(taskId as `task-${number}`))
    .filter((task): task is NonNullable<typeof task> => task !== undefined);

  const kanbanTree = project.statuses
    .flatMap((statusId) => {
      const column = statusList.find((column) => column.id === statusId);
      return column || [];
    })
    .map((column) => ({
      ...column,
      tasks: tasks,
    }));

  return <KanbanBoard kanbanTree={kanbanTree} />;
};

function isIdValid(id: string | undefined) {
  const regex = /^project-(\d+)$/;
  return regex.test(id || "");
}
