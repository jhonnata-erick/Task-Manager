import { ArrowLeft, ArrowRight, Folder, Plus } from "lucide-react";
import { DragDropProvider } from "@dnd-kit/react";
import { move } from "@dnd-kit/helpers";
import Button from "../../../../components/ui/button/button";
import { InputText } from "../../../../components/ui/form/inputText";
import type { HexColor, StatusId } from "../../../../types/workspace";
import { useSignupContext } from "../hooks/useSignupContext";
import { createStatusId, requireNonEmpty } from "../utils/workspaceBuilding";
import { SortableStatusItem } from "./SortableStatusItem";

interface ProjectBuildProperties {
  readonly statusError?: string | null;
  readonly onClearStatusError?: () => void;
}

export function ProjectBuild({
  statusError,
  onClearStatusError,
}: ProjectBuildProperties) {
  const { defaultColors, projectData, setProjectData, setFormStep } =
    useSignupContext();

  const handleRenameStatus = (id: StatusId, newTitle: string) => {
    setProjectData((previous) => ({
      ...previous,
      statuses: previous.statuses.map((status) =>
        status.id === id ? { ...status, title: newTitle } : status,
      ),
    }));
  };

  const handleColorChange = (id: StatusId, color: HexColor) => {
    setProjectData((previous) => ({
      ...previous,
      statuses: previous.statuses.map((status) =>
        status.id === id ? { ...status, color } : status,
      ),
    }));
  };

  const handleRemoveStatus = (id: StatusId) => {
    setProjectData((previous) => ({
      ...previous,
      statuses: previous.statuses.filter((status) => status.id !== id),
    }));
  };

  const handleAddStatus = () => {
    const palette = Object.values(defaultColors);
    const usedColors = new Set(
      projectData.statuses.map((status) => status.color.toLowerCase()),
    );
    const availableColor =
      palette.find((hex) => !usedColors.has(hex.toLowerCase())) ??
      palette[projectData.statuses.length % palette.length];

    setProjectData((previous) => ({
      ...previous,
      statuses: [
        ...previous.statuses,
        {
          id: createStatusId(),
          title: "New Status",
          color: availableColor,
        },
      ],
    }));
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
        defaultValue={projectData.title || "My Project"}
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
            setProjectData((previous) => ({
              ...previous,
              statuses: move(previous.statuses, event),
            }));
          }}
        >
          <div className="grid max-h-52 gap-2 overflow-y-auto pr-0.5">
            {projectData.statuses.map((status, index) => (
              <SortableStatusItem
                key={status.id}
                status={status}
                index={index}
                colors={defaultColors}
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

      <div className="mt-1 flex items-center justify-between gap-4 border-t border-border pt-4">
        <button
          type="button"
          onClick={() => setFormStep(1)}
          className="flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} />
          Back
        </button>

        <Button
          type="submit"
          variant="primary"
          className="flex items-center gap-2 px-4 py-2 cursor-pointer"
        >
          Create project
          <ArrowRight size={16} />
        </Button>
      </div>
    </div>
  );
}
