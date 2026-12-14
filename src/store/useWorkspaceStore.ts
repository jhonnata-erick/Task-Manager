import { create } from "zustand";
import type {
  Project,
  Status,
  Task,
  Workspace,
  WorkspaceStore,
} from "../types/workspace";
import getDBfromLocalStorage from "../utils/GetDatabase";

const useWorkspaceStore = create<WorkspaceStore>((set, get) => ({
  id: "",
  title: "",
  tasks: [],
  statuses: [],
  projects: [],
  priorities: [
    { title: "None", color: "#9CA3AF" },
    { title: "Low", color: "#3B82F6" },
    { title: "Medium", color: "#F59E0B" },
    { title: "High", color: "#F97316" },
    { title: "Urgent", color: "#EF4444" },
  ],
  application: {
    buildWorkspace: ({ id, title, tasks, projects, statuses }) => {
      const workspace: Workspace = {
        id: id,
        type: "workspace",
        title: title,
        tasks: tasks,
        statuses: statuses,
        projects: projects,
      };
      get().updateDb(workspace);
    },
    setWorkspaceData: (id) => {
      const database = getDBfromLocalStorage();
      const workspace = database.find((workspace) => workspace.id === id);
      if (workspace) {
        set({
          id: id,
          title: workspace.title,
          tasks: workspace.tasks,
          statuses: workspace.statuses,
          projects: workspace.projects,
        });
      } else {
        throw new Error("This workspace does not exist");
      }
    },
    setProjects: (projects) => {
      const projectList = get().projects;
      const { updateDb } = get();

      if (typeof projects === "function") {
        const newProjects = projects(projectList);
        set({ projects: newProjects });
      } else set({ projects: projects as Project[] });

      updateDb();
    },
    setTasks: (tasks) => {
      const taskList = get().tasks;
      const { updateDb } = get();

      if (typeof tasks === "function") {
        const newTasks: Task[] = tasks(taskList);
        set({ tasks: newTasks });
        set({});
      } else throw new Error(`${tasks} is not a valid callback for setTasks`);

      updateDb();
    },
    setStatuses: (statuses) => {
      const statusList = get().statuses;
      const { updateDb } = get();
      if (typeof statuses === "function") {
        const newStatuses = statuses(statusList);
        set({ statuses: newStatuses });
      } else set({ statuses: statuses as Status[] });

      updateDb();
    },
  },

  updateDb: (workspace) => {
    const database = getDBfromLocalStorage();
    const { id, title } = get();
    const tasks = get().tasks;
    const statuses = get().statuses;
    const projects = get().projects;
    const currentWorkspace: Workspace = workspace || {
      id,
      title,
      tasks,
      statuses,
      projects,
      type: "workspace",
    };
    if (database.some((workspace) => workspace.id === id)) {
      const newDatabase = database.map((workspace) =>
        workspace.id === currentWorkspace.id ? currentWorkspace : workspace,
      );
      return localStorage.setItem("workspaces", JSON.stringify(newDatabase));
    }

    localStorage.setItem(
      "workspaces",
      JSON.stringify([...database, currentWorkspace]),
    );
  },
}));

export default useWorkspaceStore;
