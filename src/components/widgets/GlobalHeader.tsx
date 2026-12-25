import { Earth, Search } from "lucide-react";
import useWorkspaceStore from "../../store/useWorkspaceStore";
import { DropdownMenu, DropdownOption } from "../ui/dropdown-menu";
import getDBfromLocalStorage from "../../utils/GetDatabase";
import { ModalContent, ModalProvider, ModalTrigger } from "../ui/modal/Modal";
import { CreateProjectForm } from "../../features/projects/CreateProjectForm";

const getProjectList = (removeThisId: string | undefined) => {
  const projects = getDBfromLocalStorage()?.projects;
  if (!projects) return;
  const array = Object.values(projects).map((project) => ({
    id: project.id,
    title: project.title,
    color: project.color,
  }));
  if (array.length === 1) return;
  return array.filter((item) => item.id !== removeThisId);
};
export default function GlobalHeader() {
  const name = useWorkspaceStore((s) => s.workspaceName);
  const currentProjectId = useWorkspaceStore((s) => s.projectId);
  const projectsList = getProjectList(currentProjectId);
  const setWorkspaceData = useWorkspaceStore(
    (s) => s.application.setWorkspaceData,
  );
  return (
    <header className="p-2">
      <div className="flex justify-between items-center">
        <DropdownMenu
          className="border-none px-1.5 py-1 bg-surface-tertiary rounded-md items-center"
          firstElement={
            <div className="flex gap-2 font-medium">
              <div className="bg-primary-500 font-semibold text-text-inverse rounded-lg px-2">
                {name[0]}
              </div>
              {name}
            </div>
          }
        >
          <DropdownMenu
            className="border-none flex gap-1 px-1 py-1 items-center hover:bg-surface-secondary rounded-md "
            firstElement={
              <>
                <p>Select a another Project</p>
              </>
            }
          >
            <div className="grid gap-2">
              {projectsList ? (
                projectsList.map((project) => (
                  <DropdownOption
                    onClick={() => setWorkspaceData(project.id)}
                    key={project.id}
                  >
                    {project.title}
                  </DropdownOption>
                ))
              ) : (
                <div className="flex gap-1 px-2 pt-2">
                  <Earth />
                  <p>No more projects</p>
                </div>
              )}
              <ModalProvider closeOn="closeBtn">
                <ModalTrigger variant="primary">
                  Create a new project
                </ModalTrigger>
                <ModalContent title="Create Your Project">
                  <CreateProjectForm />
                </ModalContent>
              </ModalProvider>
            </div>
          </DropdownMenu>
        </DropdownMenu>
        <div
          tabIndex={0}
          className=" opacity-75 flex items-center justify-between max-w-xl px-4 py-1.5 bg-white border border-gray-300 rounded-full shadow-sm focus:outline-1 focus:outline-gray-500 hover:opacity-100"
        >
          <div className="flex items-center flex-1 gap-2">
            <Search opacity={0.25} />
            <input
              type="text"
              placeholder="WIP search configs | workspaces | boards"
              className="w-full text-sm text-gray-700 bg-transparent outline-none placeholder-gray-400"
            />
          </div>
        </div>
        <div>WIP App Config</div>
      </div>
    </header>
  );
}
