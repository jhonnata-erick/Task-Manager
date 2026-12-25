import { ProjectFields } from "../../../projects/components/ProjectFields";
import { useSignupContext } from "../hooks/useSignupContext";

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

  return (
    <ProjectFields
      defaultTitle={projectData.title || "My Project"}
      statuses={projectData.statuses}
      onStatusesChange={(statuses) =>
        setProjectData((previous) => ({
          ...previous,
          statuses,
        }))
      }
      colors={defaultColors}
      statusError={statusError}
      onClearStatusError={onClearStatusError}
      onBack={() => setFormStep(1)}
      backLabel="Back"
      submitLabel="Create project"
    />
  );
}
