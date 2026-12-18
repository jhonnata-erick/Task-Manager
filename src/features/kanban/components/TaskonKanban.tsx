import { Calendar, Flag } from "lucide-react";
import type { Task } from "../../../types/workspace";
import { useSortable } from "@dnd-kit/react/sortable";

interface TaskonKanbanProperties {
  task: Task;
  statusId: `status-${number}`;
  index?: number;
}

const TaskonKanban = ({ task, statusId, index }: TaskonKanbanProperties) => {
  const { ref, isDragging } = useSortable({
    id: task.id,
    index: index || 0,
    type: "task",
    accept: "task",
    group: statusId,
  });
  return (
    <div
      ref={ref}
      id={task.id}
      className="grid gap-2 p-3 bg-surface rounded-xl border border-border"
      data-dragging={isDragging}
    >
      <p className="font-medium">{task.title}</p>
      <div className="grid gap-2 text-text-secondary">
        <p>{task.description || ""}</p>
        <div className="flex gap-2 items-center">
          <Calendar size={18} />
          <p>{task.dueDate?.split("T", 1).join("").trim() || "-"}</p>
        </div>
        <div className="flex gap-2 items-center">
          <Flag size={18} fill={task.priority.color} />
          <p>{task.priority.title || "-"}</p>
        </div>
      </div>
    </div>
  );
};
export default TaskonKanban;
