import { ArrowLeft, ArrowRight, Folder, Plus } from "lucide-react";
import { DragDropProvider } from "@dnd-kit/react";
import { move } from "@dnd-kit/helpers";
import Button from "../../../components/ui/button/button";
import { InputText } from "../../../components/ui/form/inputText";
import useWorkspaceStore from "../../../store/useWorkspaceStore";
import type { AppColors, HexColor, StatusId } from "../../../types/workspace";
import {
  createStatusId,
  requireNonEmpty,
  type StatusDraft,
} from "../utils/projectHelpers";
import { SortableStatusItem } from "./SortableStatusItem";

export interface ProjectFieldsProperties {
  readonly defaultTitle?: string;
  readonly statuses: StatusDraft[];
  readonly onStatusesChange: (statuses: StatusDraft[]) => void;
  readonly colors?: AppColors;
  readonly statusError?: string | null;
  readonly onClearStatusError?: () => void;
  readonly onBack?: () => void;
  readonly backLabel?: string;
  readonly submitLabel?: string;
}

export function ProjectFields({
  defaultTitle = "My Project",
  statuses,
  onStatusesChange,
  colors,
  statusError,
  onClearStatusError,
  onBack,
  backLabel = "Back",
  submitLabel = "Create project",
}: ProjectFieldsProperties) {
  const storeDefaultColors = useWorkspaceStore((state) => state.defaultColors);
  const paletteColors = colors ?? storeDefaultColors;

  const handleRenameStatus = (id: StatusId, newTitle: string) => {
    onStatusesChange(
      statuses.map((status) =>
        status.id === id ? { ...status, title: newTitle } : status,
      ),
    );
  };

  const handleColorChange = (id: StatusId, color: HexColor) => {
    onStatusesChange(
      statuses.map((status) =>
        status.id === id ? { ...status, color } : status,
      ),
    );
  };

  const handleRemoveStatus = (id: StatusId) => {
    onStatusesChange(statuses.filter((status) => status.id !== id));
  };

  const handleAddStatus = () => {
    const palette = Object.values(paletteColors);
    const usedColors = new Set(
      statuses.map((status) => status.color.toLowerCase()),
    );
    const availableColor =
      palette.find((hex) => !usedColors.has(hex.toLowerCase())) ??
      palette[statuses.length % palette.length];

    onStatusesChange([
      ...statuses,
      {
        id: createStatusId(),
        title: "New Status",
        color: availableColor,
      },
    ]);
    onClearStatusError?.();
  };

  return (
    <div className="grid gap-5">
      <InputText
        icon={<Folder className="text-text-secondary" size={18} />}
        className="border border-border rounded-md px-3 py-2 font-normal"
        label="Project Name"
        name="projectName"
        placeholder="My Project"
        defaultValue={defaultTitle}
        fieldValidation={requireNonEmpty("Project Name")}
      />

      <div className="grid gap-2.5">
        <div className="grid gap-0.5">
          <span className="text-base font-semibold text-text-primary">
            Project Status
          </span>
          <p className="text-sm text-text-secondary">
            Customize the default statuses or add new ones.
          </p>
        </div>

        <DragDropProvider
          onDragEnd={(event) => {
            const { operation } = event;
            if (
              event.canceled ||
              !operation.source?.id ||
              !operation.target?.id
            ) {
              return;
            }
            onStatusesChange(move(statuses, event));
          }}
        >
          <div className="grid max-h-52 gap-2 overflow-y-auto pr-0.5">
            {statuses.map((status, index) => (
              <SortableStatusItem
                key={status.id}
                status={status}
                index={index}
                colors={paletteColors}
                onRename={handleRenameStatus}
                onColorChange={handleColorChange}
                onRemove={handleRemoveStatus}
              />
            ))}
          </div>
        </DragDropProvider>

        <button
          type="button"
          onClick={handleAddStatus}
          className="flex w-full items-center justify-center gap-2 rounded-md border border-dashed border-border px-3 py-2 text-sm font-medium text-text-secondary hover:border-border-strong hover:bg-surface-secondary transition-colors cursor-pointer"
        >
          <Plus size={16} />
          Add new status
        </button>

        {statusError && (
          <p className="text-xs text-danger" role="alert">
            {statusError}
          </p>
        )}
      </div>

      <div
        className={`mt-1 flex items-center gap-4 border-t border-border pt-4 ${
          onBack ? "justify-between" : "justify-end"
        }`}
      >
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} />
            {backLabel}
          </button>
        )}

        <Button
          type="submit"
          variant="primary"
          className="flex items-center gap-2 px-4 py-2 cursor-pointer"
        >
          {submitLabel}
          <ArrowRight size={16} />
        </Button>
      </div>
    </div>
  );
}
