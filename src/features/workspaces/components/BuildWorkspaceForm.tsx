import { useState, type SubmitEvent } from "react";
import Button from "../../../components/ui/button/button";
import { Form } from "../../../components/ui/form/form";
import {
  FormProvider,
  useFormContext,
} from "../../../components/ui/form/formProvider";
import { InputText } from "../../../components/ui/form/inputText";
import { Modal } from "../../../components/ui/modal/Modal";
import type { FieldProperties } from "../../../types/formTypes";
import type { Project, Status } from "../../../types/workspace";
import useWorkspaceStore from "../../../store/useWorkspaceStore";
import createId from "../../../utils/idgen";
import { useNavigate } from "react-router";

function BuildWorkspaceFormContent() {
  const [columns, setColumns] = useState(["To-Do", "Doing", "Done"]);
  const [formError, setFormError] = useState("");
  const { formDataRef, setFormData } = useFormContext();
  const build = useWorkspaceStore((s) => s.application.buildWorkspace);
  const navigate = useNavigate();

  function handleAddColumn() {
    const columnName = formDataRef.current.newColumn?.value;
    if (typeof columnName !== "string" || !columnName.trim()) return;

    const normalizedName = columnName.trim();
    if (
      columns.some(
        (column) => column.toLowerCase() === normalizedName.toLowerCase(),
      )
    ) {
      return;
    }

    setColumns((previous) => [...previous, normalizedName]);
    const newColumnField = formDataRef.current.newColumn;
    if (newColumnField) {
      const newColumnInput = newColumnField.fieldRef.current;
      if (newColumnInput) newColumnInput.value = "";
      setFormData((previous) => ({
        ...previous,
        newColumn: { ...newColumnField, value: "" },
      }));
    }
  }

  function handleSubmit(
    event: SubmitEvent,
    formData: Record<string, FieldProperties>,
    validInputs: Record<
      string,
      | string
      | true
      | ((value: string | number | readonly string[]) => string | true)
      | undefined
    >,
  ) {
    event.preventDefault();
    if (
      !Object.values(validInputs).every(
        (validation) => validation === true || validation === undefined,
      )
    ) {
      setFormError("Revise os campos obrigatórios antes de continuar.");
      return;
    }

    const workspaceName = formData.workspaceName.value;
    const projectName = formData.projectName.value;
    if (
      typeof workspaceName !== "string" ||
      typeof projectName !== "string" ||
      !workspaceName.trim() ||
      !projectName.trim()
    ) {
      setFormError("Os nomes devem conter pelo menos um caractere.");
      return;
    }

    setFormError("");
    const workspaceId = createId("workspace") as `workspace-${number}`;
    const projectId = createId("project") as `project-${number}`;
    const statuses: Status[] = columns.map((name) => ({
      id: createId("status") as `status-${number}`,
      workspaceId,
      projectId,
      type: "status",
      title: name,
      tasks: [],
      color: "gray",
    }));
    const project: Project = {
      id: projectId,
      type: "project",
      workspaceId,
      title: projectName.trim(),
      color: "#9CA3AF",
      tasks: [],
      statuses: statuses.map((status) => status.id),
    };

    build({
      id: workspaceId,
      title: workspaceName.trim(),
      tasks: [],
      statuses,
      projects: [project],
    });
    navigate(`/app/${workspaceId}/board/overview`);
  }

  return (
    <Form autoExecuteValidation onSubmit={handleSubmit}>
      <Modal
        title="Criar workspace"
        footer={
          <Button type="submit" variant="primary">
            Criar workspace
          </Button>
        }
      >
        <div className="flex flex-col gap-4">
          {formError && (
            <p className="text-sm text-danger" role="alert">
              {formError}
            </p>
          )}
          <InputText
            name="workspaceName"
            label="Nome do workspace"
            placeholder="Ex.: Marketing"
            required
            fieldValidation={(value) =>
              typeof value === "string" && value.trim()
                ? true
                : "Informe um nome para o workspace."
            }
          />
          <hr className="border-border" />
          <InputText
            name="projectName"
            label="Nome do projeto"
            placeholder="Ex.: Campanha de lançamento"
            required
            fieldValidation={(value) =>
              typeof value === "string" && value.trim()
                ? true
                : "Informe um nome para o projeto."
            }
          />
          <div className="flex flex-col gap-2">
            <InputText
              name="newColumn"
              label="Etapas do projeto"
              placeholder="Adicionar etapa"
            />
            <Button
              type="button"
              variant="secundary"
              className="self-start"
              onClick={handleAddColumn}
            >
              Adicionar etapa
            </Button>
            <ul
              className="flex flex-wrap gap-2"
              aria-label="Etapas adicionadas"
            >
              {columns.map((column) => (
                <li
                  key={column}
                  className="rounded-md bg-surface-secondary px-2 py-1 text-sm text-text-secondary"
                >
                  {column}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Modal>
    </Form>
  );
}

function BuildWorkspaceForm() {
  return (
    <FormProvider>
      <BuildWorkspaceFormContent />
    </FormProvider>
  );
}

export default BuildWorkspaceForm;
