import { Circle, Plus } from "lucide-react";
import type { HexColor, StatusId, Task } from "../../../types/workspace";
import TaskonKanban from "./TaskonKanban";
import { CollisionPriority } from "@dnd-kit/abstract";
import { useSortable } from "@dnd-kit/react/sortable";
import { useDroppable } from "@dnd-kit/react";

interface KanbanColumnProperties {
  columnId: StatusId;
  columnName: string;
  color: HexColor;
  tasks: Task[];
  index?: number;
}

const KanbanColumn = ({
  columnId,
  columnName,
  color,
  tasks,
  index,
}: KanbanColumnProperties) => {
  const { ref } = useSortable({
    id: columnName,
    index: index || 0,
    type: "column",
    accept: ["column"],
    collisionPriority: CollisionPriority.Low,
  });
  const { ref: droppableReference } = useDroppable({
    id: columnId,
    accept: "task",
    collisionPriority: 3,
  });
  return (
    <div
      ref={ref}
      className="h-fit bg-surface-secondary group shrink-0 w-80 rounded-xl overflow-hidden"
    >
      <div
        style={{ "--cor": color } as React.CSSProperties}
        className={`p-2 bg-(--cor)/40`}
      >
        <div className="grid gap-4">
          <div className="flex justify-between items-center">
            <div className="flex gap-3 items-center">
              <div className="flex gap-1 px-2 bg-text-primary/10 items-center rounded-lg font-medium">
                <Circle size={18} />
                <p>{columnName.toLocaleUpperCase()}</p>
              </div>
              <p className="text-gray-500 font-semibold">{tasks.length}</p>
            </div>
            <div className="opacity-0 group-hover:opacity-100 duration-75 ease-in-out">
              OPCOES
            </div>
          </div>

          <div ref={droppableReference} className="grid gap-3">
            <div className="grid gap-3">
              {tasks.map((task, index) => (
                <TaskonKanban
                  key={task.id}
                  task={task}
                  statusId={columnId}
                  index={index}
                />
              ))}
            </div>

            <div className="flex gap-2 items-center">
              <Plus size={18} />
              <p>Add a new task</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default KanbanColumn;
