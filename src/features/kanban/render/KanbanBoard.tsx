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
import { move } from "@dnd-kit/helpers";
import { isSortable } from "@dnd-kit/react/sortable";

interface KanbanBoardProperties {
  kanbanTree: {
    tasks: Task[];
    id: `status-${number}`;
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
            const { source, target, canceled } = operation;
            if (!source?.id || !target?.id) return;
            if (source?.type === "task" && isSortable(source)) {
              setStatuses((statuses) => {
                if (canceled) return statuses;
                if (source.group === target.id) {
                  const column = statuses.find(
                    (status) => status.id === source.group,
                  );
                  if (!column) return statuses;
                  const { initialIndex, index } = source;
                  const sourceTasks = column.tasks;
                  const [moved] = sourceTasks.splice(initialIndex, 1);
                  sourceTasks.splice(index, 0, moved);
                  return statuses.map((status) => {
                    if (status.id === column.id)
                      return { ...status, tasks: sourceTasks };
                    return status;
                  });
                } else {
                  const { initialIndex, index, initialGroup } = source;
                  if (!initialGroup) return statuses;
                  const initialColumn = statuses.find(
                    (status) => status.id === initialGroup,
                  );
                  const targetColumn = statuses.find(
                    (status) =>
                      status.id ===
                      (String(target.id).includes("status") ? target.id : ""),
                  );
                  if (!initialColumn || !targetColumn) return statuses;
                  const sourceTasks = initialColumn.tasks;
                  const targetTasks = targetColumn.tasks;
                  const [moved] = sourceTasks.splice(initialIndex, 1);
                  targetTasks.splice(index, 0, moved);
                  return statuses.map((status) => {
                    if (status.id === initialColumn.id)
                      return { ...status, tasks: sourceTasks };
                    else if (status.id === targetColumn.id)
                      return { ...status, tasks: targetTasks };
                    else return status;
                  });
                }
              });
            }
          }}
          onDragEnd={(event) => {
            const { operation } = event;
            const { source, target } = operation;
            if (!source?.id || !target?.id) return;
            if (source?.type === "column")
              return setStatuses((statuses) => move(statuses, event));
          }}
        >
          {kanbanTree.map((column, index) => {
            return (
              <KanbanColumn
                key={column.id}
                columnId={column.id}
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
