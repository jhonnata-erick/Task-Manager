import { Plus } from "lucide-react";
import type { Task } from "../../../types/workspace";
import KanbanColumn from "./KanbanColumn";
import { useEffect } from "react";
import { OverlayTrigger } from "../../../components/ui/overlay/OverlayTrigger";
import { OverlayProvider } from "../../../components/ui/overlay/OverlayProvider";
import OverlayContent from "../../../components/ui/overlay/OverlayContent";
import { CreateTask } from "../../tasks/components/CreateTask";
import { dragToScroll } from "../../../utils/dragToScrollEffect";
import { DragDropProvider } from "@dnd-kit/react";
import useWorkspaceStore from "../../../store/useWorkspaceStore";
import { isSortable } from "@dnd-kit/react/sortable";

interface KanbanBoardProperties {
  kanbanTree: {
    tasks: Task[];
    id: `status-${number}`;
    workspaceId: `workspace-${number}`;
    projectId: `project-${number}`;
    type: "status";
    title: string;
    color: string;
  }[];
}

const KanbanBoard = ({ kanbanTree }: KanbanBoardProperties) => {
  const setTasks = useWorkspaceStore((s) => s.application.setTasks);
  const setStatuses = useWorkspaceStore((s) => s.application.setStatuses);

  useEffect(dragToScroll, []);

  return (
    <div className="flex flex-col flex-1">
      <div className="flex items-center p-2 justify-between">
        <div>BOARD NAME</div>
        <div className="flex gap-2">
          <button className="px-1 py-0.5 flex items-center gap-0.5 bg-surface-secondary rounded-lg border border-border">
            <p>Add new column</p>
            <Plus size={18} />
          </button>
          <OverlayProvider closeOn="clickout">
            <OverlayTrigger className="px-1 py-0.5 flex items-center gap-0.5 bg-primary rounded-lg">
              <p>Add new task</p>
              <Plus size={18} />
            </OverlayTrigger>
            <OverlayContent id="createTaskForm" darkerBg>
              <CreateTask />
            </OverlayContent>
          </OverlayProvider>
        </div>
      </div>
      <div className="scroll-on-drag flex flex-1 gap-3 p-4 overflow-x-auto scrollbar-thin">
        <DragDropProvider
          onBeforeDragStart={() => {
            // Optionally prevent dragging
          }}
          onDragOver={(event) => {
            const { operation } = event;
            const { source, target } = operation;
            if (!source?.id && !target?.id) return;
            if (source?.type === "column") return;
            if (isSortable(source)) {
              const { initialIndex, index, initialGroup, group } = source;
              if (initialGroup == null || group == null) return;
              setStatuses((statuses) => {
                if (initialGroup === group) {
                  const groupTasks = kanbanTree.find(
                    (item) => item.id === group,
                  )!.tasks;
                  const [removedTask] = groupTasks.splice(initialIndex, 1);
                  groupTasks.splice(index, 0, removedTask);
                  return statuses.map((status) =>
                    status.id === group
                      ? {
                          ...status,
                          tasks: groupTasks.map((task) => task.id),
                        }
                      : status,
                  );
                }
                console.log(group);
                const sourceTasks = kanbanTree.find(
                  (item) => item.id === initialGroup,
                )!.tasks;
                const targetTasks = kanbanTree.find(
                  (item) => item.id === group,
                )!.tasks;
                const [removedTask] = {
                  ...sourceTasks.splice(initialIndex, 1),
                  statusId: group,
                };
                targetTasks.splice(index, 0, removedTask);
                setTasks((tasks) =>
                  tasks.map((task) =>
                    task.id === removedTask.id ? removedTask : task,
                  ),
                );
                return statuses.map((status) => {
                  if (status.id === initialGroup) {
                    return {
                      ...status,
                      tasks: sourceTasks.map((task) => task.id),
                    };
                  } else if (status.id === group) {
                    return {
                      ...status,
                      tasks: targetTasks.map((task) => task.id),
                    };
                  } else return status;
                });
              });
            }
          }}
          onDragStart={({ operation }) => {
            console.log("Started dragging", operation.source?.id);
          }}
          onDragEnd={() => {}}
        >
          {kanbanTree.map((column, index) => {
            return (
              <KanbanColumn
                key={column.id}
                id={column.id}
                columnName={column.title}
                index={index}
                tasks={column.tasks}
              />
            );
          })}
        </DragDropProvider>
      </div>
    </div>
  );
};
export default KanbanBoard;
