import { useEffect, useRef, useState } from "react";
import { GripVertical, Trash2 } from "lucide-react";
import { useSortable } from "@dnd-kit/react/sortable";
import type {
  AppColors,
  HexColor,
  StatusId,
} from "../../../../types/workspace";
import { StatusColorPicker } from "./StatusColorPicker";

export interface SignupStatusDraft {
  id: StatusId;
  title: string;
  color: HexColor;
}

interface SortableStatusItemProperties {
  readonly status: SignupStatusDraft;
  readonly index: number;
  readonly colors: AppColors;
  readonly onRename: (id: StatusId, newTitle: string) => void;
  readonly onColorChange: (id: StatusId, color: HexColor) => void;
  readonly onRemove: (id: StatusId) => void;
}

export function SortableStatusItem({
  status,
  index,
  colors,
  onRename,
  onColorChange,
  onRemove,
}: SortableStatusItemProperties) {
  const { ref, handleRef, isDragging } = useSortable({
    id: status.id,
    index,
    type: "status",
    accept: ["status"],
  });

  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(status.title);
  const inputReference = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isEditing) {
      inputReference.current?.focus();
      inputReference.current?.select();
    }
  }, [isEditing]);

  const handleStartEdit = () => {
    setDraftTitle(status.title);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setDraftTitle(status.title);
    setIsEditing(false);
  };

  const handleUpdate = () => {
    const trimmed = draftTitle.trim();
    if (trimmed.length > 0) {
      onRename(status.id, trimmed);
    } else {
      setDraftTitle(status.title);
    }
    setIsEditing(false);
  };

  return (
    <div
      ref={ref}
      data-dragging={isDragging}
      className={`flex items-center justify-between gap-2 rounded-md border border-border bg-surface px-3 py-2 transition-shadow ${
        isDragging ? "opacity-60 shadow-md" : ""
      }`}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <button
          ref={handleRef}
          type="button"
          aria-label={`Reorder ${status.title}`}
          className="shrink-0 cursor-grab text-text-tertiary hover:text-text-secondary active:cursor-grabbing"
        >
          <GripVertical size={16} />
        </button>

        <StatusColorPicker
          statusId={status.id}
          value={status.color}
          colors={colors}
          onChange={(color) => onColorChange(status.id, color)}
        />

        {isEditing ? (
          <div className="flex min-w-0 flex-1 items-center gap-1.5">
            <input
              ref={inputReference}
              type="text"
              value={draftTitle}
              onChange={(event) => setDraftTitle(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  event.stopPropagation();
                  handleUpdate();
                } else if (event.key === "Escape") {
                  event.preventDefault();
                  event.stopPropagation();
                  handleCancel();
                }
              }}
              aria-label="Edit status name"
              className="min-w-0 flex-1 rounded-sm border border-border bg-transparent px-2 py-0.5 text-sm text-text-primary focus:border-primary focus:outline-none"
            />
            <button
              type="button"
              onClick={handleCancel}
              className="shrink-0 rounded-sm px-1.5 py-0.5 text-xs text-text-tertiary hover:bg-surface-secondary hover:text-text-primary transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleUpdate}
              className="shrink-0 rounded-sm px-1.5 py-0.5 text-xs font-medium text-primary hover:bg-primary-subtle hover:text-primary-hover transition-colors cursor-pointer"
            >
              Update
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleStartEdit}
            title="Click to rename"
            className="min-w-0 flex-1 cursor-text truncate text-left text-sm font-normal text-text-primary hover:text-primary transition-colors"
          >
            {status.title}
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={() => onRemove(status.id)}
        aria-label={`Remove ${status.title}`}
        className="shrink-0 rounded-sm p-1 text-text-tertiary hover:text-danger transition-colors cursor-pointer"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}
