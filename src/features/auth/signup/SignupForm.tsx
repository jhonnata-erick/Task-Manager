import { useState } from "react";
import { Navigate, useNavigate } from "react-router";
import { X } from "lucide-react";
import getDBfromLocalStorage from "../../../utils/GetDatabase";
import { UserDataStep } from "./components/UserData";
import { ProjectBuild } from "./components/ProjectBuild";
import { Form } from "../../../components/ui/form/form";
import { SignupSidebar } from "./components/Sidebar";
import { useSignupContext } from "./hooks/useSignupContext";
import { createProjectId, createUserId } from "./utils/workspaceBuilding";
import type { Database, Project, Status } from "../../../types/workspace";
import useWorkspaceStore from "../../../store/useWorkspaceStore";

const stepsInfo = {
  0: {
    title: "Create your account",
    description: "Write your username and password to start.",
  },
  1: {
    title: "Customize your project",
    description:
      "Name your project and organize your statuses however you like.",
  },
};

export function SignupForm() {
  const navigate = useNavigate();
  const databaseCheck = getDBfromLocalStorage();
  const {
    formStep,
    setFormStep,
    userData,
    setUserData,
    projectData,
    setProjectData,
    defaultColors,
  } = useSignupContext();
  const [statusError, setStatusError] = useState<string | null>(null);

  const buildDatabase = useWorkspaceStore(
    (state) => state.application.buildDatabase,
  );
  const setWorkspaceData = useWorkspaceStore(
    (state) => state.application.setWorkspaceData,
  );

  if (databaseCheck) {
    const projects: Project[] | [] = Object.values(databaseCheck.projects);
    if (projects.length > 0) return <Navigate to={`/app/${projects[0].id}/`} />;
  }

  const stepIndex = (formStep - 1) as 0 | 1;

  return (
    <div className="flex bg-surface">
      <SignupSidebar currentStep={formStep} />
      <Form
        autoExecuteValidation
        onSubmit={(event, formData, validInputs) => {
          event.preventDefault();

          if (
            formStep === 1 &&
            validInputs.username === true &&
            validInputs.password === true
          ) {
            const username = (formData.username.value as string).trim();
            const password = (formData.password.value as string).trim();
            const userId = createUserId();
            const workspaceName = `${username[0]}'s Workspace`;

            const database: Database = {
              id: userId,
              username,
              password,
              workspaceName,
              projects: {},
            };

            setUserData({ username, password });
            buildDatabase(database);
            setFormStep(2);
            return;
          }

          if (formStep === 2 && validInputs.projectName === true) {
            if (projectData.statuses.length === 0) {
              setStatusError("Add at least one status to continue.");
              return;
            }

            const existingDatabase = getDBfromLocalStorage();
            const userId = existingDatabase?.id ?? createUserId();
            const projectId = createProjectId(userId);
            const projectTitle =
              (formData.projectName.value as string).trim() || "My Project";

            const statuses: Status[] = projectData.statuses.map((status) => ({
              id: status.id,
              type: "status",
              title: status.title.trim() || "Untitled",
              color: status.color,
              tasks: [],
            }));

            const project: Project = {
              id: projectId,
              type: "project",
              title: projectTitle,
              color: defaultColors.gray,
              tasks: [],
              statuses,
            };

            const username =
              existingDatabase?.username || userData.username.trim();
            const password =
              existingDatabase?.password || userData.password.trim();
            const workspaceName =
              existingDatabase?.workspaceName ||
              `${username[0] ?? "M"}'s Workspace`;

            const database: Database = {
              id: userId,
              username,
              password,
              workspaceName,
              projects: {
                ...existingDatabase?.projects,
                [projectId]: project,
              },
            };

            setProjectData((previous) => ({
              ...previous,
              title: projectTitle,
            }));
            buildDatabase(database);
            setWorkspaceData(projectId);
            navigate(`/app/${projectId}/board/overview`);
          }
        }}
        className="relative grid w-full min-w-md gap-5 p-8"
      >
        <button
          type="button"
          onClick={() => navigate("/")}
          aria-label="Close"
          className="absolute top-4 right-4 rounded-sm p-1 text-text-tertiary hover:bg-surface-secondary hover:text-text-primary transition-colors cursor-pointer"
        >
          <X size={20} />
        </button>

        <div className="grid gap-1 pr-6">
          <h1 className="text-3xl font-bold text-text-primary">
            {stepsInfo[stepIndex].title}
          </h1>
          <p className="text-sm text-text-secondary">
            {stepsInfo[stepIndex].description}
          </p>
        </div>

        {
          [
            <UserDataStep key="userDataStep0" />,
            <ProjectBuild
              key="projectBuildStep1"
              statusError={statusError}
              onClearStatusError={() => setStatusError(null)}
            />,
          ][stepIndex]
        }
      </Form>
    </div>
  );
}
