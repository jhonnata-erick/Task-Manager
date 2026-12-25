import { useState } from "react";
import { useNavigate } from "react-router";
import { Form } from "../../components/ui/form/form";
import { FormProvider } from "../../components/ui/form/formProvider";
import useWorkspaceStore from "../../store/useWorkspaceStore";
import type {
  Database,
  Project,
  ProjectId,
  Status,
} from "../../types/workspace";
import getDBfromLocalStorage from "../../utils/GetDatabase";
import { ProjectFields } from "./components/ProjectFields";
import {
  createDefaultStatuses,
  createProjectId,
  type StatusDraft,
} from "./utils/projectHelpers";

interface CreateProjectFormProperties {
  readonly onSuccess?: (projectId: ProjectId) => void;
  readonly onCancel?: () => void;
}

export const CreateProjectForm = ({
  onSuccess,
  onCancel,
}: CreateProjectFormProperties) => {
  const navigate = useNavigate();
  const defaultColors = useWorkspaceStore((state) => state.defaultColors);
  const buildDatabase = useWorkspaceStore(
    (state) => state.application.buildDatabase,
  );
  const setWorkspaceData = useWorkspaceStore(
    (state) => state.application.setWorkspaceData,
  );

  const [statuses, setStatuses] = useState<StatusDraft[]>(() =>
    createDefaultStatuses(defaultColors),
  );
  const [statusError, setStatusError] = useState<string | null>(null);

  return (
    <FormProvider>
      <Form
        autoExecuteValidation
        onSubmit={(event, formData, validInputs) => {
          event.preventDefault();

          if (validInputs.projectName !== true) {
            return;
          }

          if (statuses.length === 0) {
            setStatusError("Add at least one status to continue.");
            return;
          }

          const existingDatabase = getDBfromLocalStorage();
          if (!existingDatabase) {
            navigate("/signup");
            return;
          }

          const projectId = createProjectId(existingDatabase.id);
          const projectTitle =
            (formData.projectName.value as string).trim() || "My Project";

          const projectStatuses: Status[] = statuses.map((status) => ({
            id: status.id,
            type: "status",
            title: status.title.trim() || "Untitled",
            color: status.color,
            tasks: [],
          }));

          const newProject: Project = {
            id: projectId,
            type: "project",
            title: projectTitle,
            color: defaultColors.gray,
            tasks: [],
            statuses: projectStatuses,
          };

          const updatedDatabase: Database = {
            ...existingDatabase,
            projects: {
              ...existingDatabase.projects,
              [projectId]: newProject,
            },
          };

          buildDatabase(updatedDatabase);
          setWorkspaceData(projectId);
          onSuccess?.(projectId);
          navigate(`/app/${projectId}/board/overview`);
        }}
        className="grid gap-5"
      >
        <ProjectFields
          statuses={statuses}
          onStatusesChange={(nextStatuses) => {
            setStatuses(nextStatuses);
            if (nextStatuses.length > 0 && statusError) {
              setStatusError(null);
            }
          }}
          colors={defaultColors}
          statusError={statusError}
          onClearStatusError={() => setStatusError(null)}
          onBack={onCancel}
          backLabel="Cancel"
          submitLabel="Create project"
        />
      </Form>
    </FormProvider>
  );
};
