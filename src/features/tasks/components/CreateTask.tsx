import { Badge, Flag, FolderClosed } from "lucide-react";
import Button from "../../../components/ui/button/button";
import { Form } from "../../../components/ui/form/form";
import { FormProvider } from "../../../components/ui/form/formProvider";
import { TextArea } from "../../../components/ui/form/textarea";
import useWorkspaceStore from "../../../store/useWorkspaceStore";
import { InputText } from "../../../components/ui/form/inputText";
import { Option, Select } from "../../../components/ui/form/select";
import { getCrypto } from "../../../utils/idgen";
import getDBfromLocalStorage from "../../../utils/GetDatabase";
import type {
  Priority,
  ProjectId,
  StatusId,
  Task,
  TaskId,
} from "../../../types/workspace";
import { FieldWrapper } from "../../../components/ui/form/FieldWrapper";
import { FieldProvider } from "../../../components/ui/form/input/provider";
import { Input } from "../../../components/ui/form/input/input";
import { useOverlayContext } from "../../../components/ui/overlay/OverlayProvider";
export const CreateTask = () => {
  const activeProjectId = useWorkspaceStore((s) => s.projectId);
  const priorities = useWorkspaceStore((s) => s.priorities);
  const statuses = useWorkspaceStore((s) => s.statuses);
  const setStatuses = useWorkspaceStore((s) => s.application.setStatuses);
  const setTasks = useWorkspaceStore((s) => s.application.setTasks);
  const updateDatabase = useWorkspaceStore((s) => s.updateDb);
  const { close } = useOverlayContext();

  const database = getDBfromLocalStorage();
  const projects = database?.projects ?? {};
  const projectList = Object.values(projects);
  const defaultProjectId = activeProjectId ?? projectList[0]?.id;
  const currentProject = defaultProjectId
    ? projects[defaultProjectId]
    : undefined;
  const defaultStatus = statuses[0];

  return (
    <FormProvider>
      <Form
        autoExecuteValidation
        onSubmit={(submitEvent, formData, validInputs) => {
          submitEvent.preventDefault();
          const valid_inputs = Object.entries(validInputs);
          if (
            !valid_inputs.every(
              (pars) => pars[1] === true || pars[1] === undefined,
            )
          ) {
            close();
            return;
          }
          const title = formData["title"].value as string;
          const statusId = formData["status"]?.value as StatusId | undefined;
          const projectId =
            (formData["projectId"]?.value as ProjectId | undefined) ??
            defaultProjectId;
          const priority = JSON.parse(
            formData["priority"].value as string,
          ) as Priority;
          const description = (
            formData["description"]?.value as string | undefined
          )?.trim();
          const dueDate = formData["dueDate"]?.value as string | undefined;

          const id: TaskId = `t-${getCrypto.numbers(6)}`;
          const task: Task = {
            id,
            type: "task",
            title,
            createdAt: new Date().toISOString(),
            dueDate: dueDate || undefined,
            priority,
            description: description || undefined,
          };

          if (!projectId || projectId === activeProjectId) {
            setTasks((tasks) => [...tasks, task]);
            if (statusId) {
              setStatuses((previousStatuses) =>
                previousStatuses.map((status) =>
                  statusId === status.id
                    ? {
                        ...status,
                        tasks: [...status.tasks, id],
                      }
                    : status,
                ),
              );
            }
          } else if (database && projects[projectId]) {
            const targetProject = projects[projectId];
            updateDatabase({
              ...database,
              projects: {
                ...database.projects,
                [projectId]: {
                  ...targetProject,
                  tasks: [...targetProject.tasks, task],
                  statuses: statusId
                    ? targetProject.statuses.map((status) =>
                        status.id === statusId
                          ? { ...status, tasks: [...status.tasks, id] }
                          : status,
                      )
                    : targetProject.statuses,
                },
              },
            });
          }

          close();
        }}
      >
        <div className="flex flex-col gap-2">
          <InputText
            name="title"
            className="text-xl p-1 hover:bg-surface-tertiary"
            required
            placeholder="Task Name"
            validateOnBlur
            fieldValidation={(value) => {
              if ([...(value as string)].length < 3)
                return "Has to be at least 3 characteress";
              return true;
            }}
          />
          <TextArea
            name="description"
            placeholder="Add a description..."
            rows={2}
          />
          <div className="flex gap-2 items-end font-medium flex-wrap">
            <div className="flex flex-col gap-1">
              <label htmlFor="selectProjects">Project</label>
              <Select
                id="selectProjects"
                name="projectId"
                label="Projects"
                firstElement={
                  currentProject ? (
                    <div className="flex gap-1 items-center">
                      <FolderClosed size={18} color={currentProject.color} />
                      {currentProject.title}
                    </div>
                  ) : (
                    <span className="text-sm">No projects</span>
                  )
                }
                defaultValue={defaultProjectId ?? ""}
              >
                {projectList.length === 0 ? (
                  <p className="text-sm">No projects, create one</p>
                ) : (
                  projectList.map((project) => {
                    return (
                      <Option
                        value={project.id}
                        key={project.id}
                        className="flex gap-1 py-0.5 px-1 rounded-sm items-center hover:bg-surface-tertiary"
                      >
                        <FolderClosed size={18} color={project.color} />
                        {project.title}
                      </Option>
                    );
                  })
                )}
              </Select>
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="selectProjects">Priority</label>
              <Select
                name="priority"
                firstElement={
                  <div className="flex w-full gap-1 items-center rounded-sm">
                    <Flag size={18} fill={priorities[0].color} />
                    {priorities[0].title}
                  </div>
                }
                defaultValue={JSON.stringify(priorities[0])}
              >
                {priorities.map((priority) => (
                  <Option
                    key={priority.title}
                    value={JSON.stringify(priority)}
                    className="flex w-full gap-1 px-1.5 py-1 items-center rounded-sm hover:bg-surface-tertiary"
                  >
                    <Flag size={18} fill={priority.color} />
                    {priority.title}
                  </Option>
                ))}
              </Select>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="selectProjects">Status</label>
              <Select
                name="status"
                label="Status"
                firstElement={
                  defaultStatus ? (
                    <div className="flex w-full gap-1 items-center rounded-sm">
                      <Badge size={18} fill={defaultStatus.color} />
                      {defaultStatus.title}
                    </div>
                  ) : (
                    <span className="text-sm">No statuses</span>
                  )
                }
                defaultValue={defaultStatus?.id ?? ""}
              >
                {statuses.map((status) => (
                  <Option
                    key={status.id}
                    value={status.id}
                    className="flex w-full gap-1 px-1.5 py-1 items-center rounded-sm hover:bg-surface-tertiary"
                  >
                    <Badge size={18} fill={status.color} />
                    {status.title}
                  </Option>
                ))}
              </Select>
            </div>
            <FieldProvider name="dueDate" label="Due date">
              <FieldWrapper>
                <Input
                  className="border border-border rounded-md p-1"
                  type="datetime-local"
                />
              </FieldWrapper>
            </FieldProvider>
          </div>
        </div>
        <div>
          <Button type="submit" variant="primary">
            Create Task
          </Button>
        </div>
      </Form>
    </FormProvider>
  );
};
