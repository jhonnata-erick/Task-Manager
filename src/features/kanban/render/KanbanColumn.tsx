import { Circle, Plus } from "lucide-react";
import type { Task } from "../../../types/workspace";
import TaskonKanban from "./TaskonKanban";
import { CollisionPriority } from "@dnd-kit/abstract";
import { useSortable } from "@dnd-kit/react/sortable";

interface KanbanColumnProperties {
  id: string;
  columnName: string;
  tasks: Task[];
  index?: number;
}

const KanbanColumn = ({
  id,
  columnName,
  tasks,
  index,
}: KanbanColumnProperties) => {
  const { ref } = useSortable({
    id,
    index: index || 0,
    type: "column",
    accept: ["task", "column"],
    collisionPriority: CollisionPriority.Low,
  });
  return (
    <div
      ref={ref}
      className="shrink-0 w-80 bg-surface-secondary rounded-xl p-2 h-fit"
    >
      <div className="grid gap-4">
        <div className="flex gap-3 items-center">
          <div className="flex gap-1 px-1 bg-surface-tertiary items-center rounded-lg">
            <Circle size={18} />
            <p>{columnName}</p>
          </div>
          <p className="text-gray-500 font-semibold">{tasks.length}</p>
        </div>
        <div className="grid gap-3">
          <div className="grid gap-3">
            {tasks.map((task, index) => (
              <TaskonKanban
                key={task.id}
                task={task}
                column={id}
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
  );
};
export default KanbanColumn;
