import { Plus } from "lucide-react";
import type { HexColor, Task } from "../../../types/workspace";
import KanbanColumn from "./KanbanColumn";
import { useEffect, useRef } from "react";
import { CreateTask } from "../../tasks/components/CreateTask";
import { dragToScroll } from "../../../utils/dragToScrollEffect";
import { DragDropProvider } from "@dnd-kit/react";
import useWorkspaceStore from "../../../store/useWorkspaceStore";
import { move } from "@dnd-kit/helpers";
import { isSortable } from "@dnd-kit/react/sortable";
import {
  ModalContent,
  ModalProvider,
  ModalTrigger,
} from "../../../components/ui/modal/Modal";

interface KanbanBoardProperties {
  kanbanTree: {
    tasks: Task[];
    id: `s-${number}`;
    type: "status";
    title: string;
    color: HexColor;
  }[];
  boardName: string;
}

const KanbanBoard = ({ kanbanTree, boardName }: KanbanBoardProperties) => {
  const setStatuses = useWorkspaceStore((s) => s.application.setStatuses);
  const statuses = useWorkspaceStore((workspace) => workspace.statuses);
  const statusesReference = useRef(statuses);

  useEffect(dragToScroll, []);

  return (
    <div className="flex flex-col flex-1 ">
      <div className="flex items-center p-2 justify-between">
        <div>{boardName}</div>
        <div className="flex gap-2">
          <ModalProvider>
            <ModalTrigger className="px-1 py-0.5 flex items-center gap-0.5 bg-primary rounded-lg">
              <p>Add new task</p>
              <Plus size={18} />
            </ModalTrigger>
            <ModalContent title="Create task">
              <CreateTask />
            </ModalContent>
          </ModalProvider>
        </div>
      </div>
      <div className="scroll-on-drag flex flex-1 gap-3 p-4 overflow-x-auto scrollbar-thin">
        <DragDropProvider
          onDragStart={() => {
            statusesReference.current = statuses;
          }}
          onDragOver={(event) => {
            const { operation } = event;
            const { source, target, canceled } = operation;
            if (!source?.id || !target?.id) return;
            if (source?.type === "task" && isSortable(source)) {
              setStatuses((statuses) => {
                if (canceled) return statuses;
                const items = Object.fromEntries(
                  statuses.map((status) => [status.id, status.tasks]),
                );
                const newItemsPars = move(items, event);
                const newStatuses = statuses.map((status) => ({
                  ...status,
                  tasks: newItemsPars[status.id],
                }));
                return newStatuses;
              });
            }
          }}
          onDragEnd={(event) => {
            const { operation } = event;
            const { source, target } = operation;
            if (!source?.id || !target?.id) return;
            if (event.canceled)
              return setStatuses(() => statusesReference.current);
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
                color={column.color}
                index={index}
                tasks={column.tasks}
              />
            );
          })}
          <button className="shrink-0 rounded-lg pl-2 pr-3.5 py-2 h-fit font-semibold hover:bg-surface-tertiary duration-100 ease-in-out">
            <div className="flex gap-2 items-center">
              <Plus size={18} strokeWidth={2.5} />
              <p>Add a new status</p>
            </div>
          </button>
        </DragDropProvider>
      </div>
    </div>
  );
};
export default KanbanBoard;
