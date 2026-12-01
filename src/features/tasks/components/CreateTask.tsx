import { Badge, Flag, FolderClosed } from "lucide-react";
import Button from "../../../components/ui/button/button";
import { Form } from "../../../components/ui/form/form";
import { FormProvider } from "../../../components/ui/form/formProvider";
import { TextArea } from "../../../components/ui/form/textarea";
import { Modal } from "../../../components/ui/modal/Modal";
import useWorkspaceStore from "../../../store/useWorkspaceStore";
import { InputText } from "../../../components/ui/form/inputText";
import { Option, Select } from "../../../components/ui/form/select";
import createId from "../../../utils/idgen";
import type { Priority, Task } from "../../../types/workspace";
import { FieldWrapper } from "../../../components/ui/form/fieldWrapper";
import { FieldProvider } from "../../../components/ui/form/input/provider";
import { Input } from "../../../components/ui/form/input/input";
import { useOverlayContext } from "../../../components/ui/overlay/OverlayProvider";
export const CreateTask = () => {
  const projects = useWorkspaceStore((s) => s.projects);
  const priorities = useWorkspaceStore((s) => s.priorities);
  const statuses = useWorkspaceStore((s) => s.statuses);
  const workspaceId = useWorkspaceStore((s) => s.id);
  const setTask = useWorkspaceStore((s) => s.application.setTask);
  const { close } = useOverlayContext();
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
          console.log(formData);
          const title = formData["title"].value as string;
          const statusId = formData["status"].value as string;
          const projectId = formData["projectId"].value as string;
          const priority = JSON.parse(
            formData["priority"].value as string,
          ) as Priority;
          const description = formData["description"].value as string;
          const dueDate = formData["dueDate"].value as string;

          const id = createId("task");
          const task: Task = {
            id: id,
            type: "task",
            title: title,
            statusId: statusId,
            workspaceId: workspaceId,
            projectId: projectId,
            createdAt: new Date().toISOString(),
            dueDate: dueDate,
            priority: priority,
            description: description.trim(),
          };
          setTask(task);
          close();
        }}
      >
        <Modal
          title="Create Task"
          footer={
            <Button type="submit" variant="primary">
              Create Task
            </Button>
          }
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
                    <div className="flex gap-1 items-center">
                      <FolderClosed size={18} color={projects[0].color} />
                      {projects[0].title}
                    </div>
                  }
                  defaultValue={projects[0].id}
                >
                  {projects.length === 0 ? (
                    <p className="text-sm">No projects, create one</p>
                  ) : (
                    projects.map((project) => {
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
                  defaultValue={priorities[0].title}
                >
                  {priorities.map((priority) => (
                    <Option
                      key={priority.title}
                      value={JSON.stringify({
                        title: priority.title,
                        color: priority.color,
                      })}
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
                    <div className="flex w-full gap-1 items-center rounded-sm">
                      <Badge size={18} fill={statuses[0].color} />
                      {statuses[0].title}
                    </div>
                  }
                  defaultValue={statuses[0].id}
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
        </Modal>
      </Form>
    </FormProvider>
  );
};
