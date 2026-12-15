import { create } from "zustand";
import {
  projectsRecordSchema,
  statusesArraySchema,
  tasksArraySchema,
  workspaceSchema,
  type Database,
  type Workspace,
  type WorkspaceStore,
} from "../types/workspace";
import getDBfromLocalStorage from "../utils/GetDatabase";
import z from "zod";

const useWorkspaceStore = create<WorkspaceStore>((set, get) => ({
  id: "",
  title: "",
  tasks: [],
  statuses: [],
  projects: {},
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
      try {
        const validWorkspace = workspaceSchema.parse(workspace);
        get().updateDb(validWorkspace);
      } catch (error) {
        if (error instanceof z.ZodError) {
          console.error(error.issues);
        }
      }
    },
    setWorkspaceData: (id) => {
      const database = getDBfromLocalStorage();
      const workspace = database[id];
      if (workspace) {
        try {
          workspaceSchema.parse(workspace);
          set({
            id: id,
            title: workspace.title,
            tasks: workspace.tasks,
            statuses: workspace.statuses,
            projects: workspace.projects,
          });
        } catch (error) {
          if (error instanceof z.ZodError) {
            console.error(error.issues);
          }
        }
      } else {
        throw new Error("This workspace does not exist");
      }
    },
    setProjects: (callback) => {
      const previousProjects = get().projects;
      const { updateDb } = get();
      try {
        const newProjects = projectsRecordSchema.parse(
          callback(previousProjects),
        );
        set({ projects: newProjects });
        updateDb();
      } catch (error) {
        if (error instanceof z.ZodError) {
          console.error(error.issues);
        }
      }
    },

    setTasks: (callback) => {
      const previousTasks = get().tasks;
      const { updateDb } = get();
      try {
        const newTasks = tasksArraySchema.parse(callback(previousTasks));
        set({
          tasks: newTasks,
        });
        updateDb();
      } catch (error) {
        if (error instanceof z.ZodError) {
          console.error(error.issues);
        }
      }
    },

    setStatuses: (callback) => {
      const previousStatuses = get().statuses;
      const { updateDb } = get();
      try {
        const newStatuses = statusesArraySchema.parse(
          callback(previousStatuses),
        );
        set({
          statuses: newStatuses,
        });
        updateDb();
      } catch (error) {
        if (error instanceof z.ZodError) {
          console.error(error.issues);
        }
      }
    },
  },

  updateDb: (workspace) => {
    const database = getDBfromLocalStorage();
    const { id, title, tasks, statuses, projects } = get();

    try {
      const currentWorkspace = workspaceSchema.parse(
        workspace ?? {
          id,
          title,
          tasks,
          statuses,
          projects,
          type: "workspace",
        },
      );

      const newDatabase: Database = {
        ...database,
        [currentWorkspace.id]: currentWorkspace,
      };

      localStorage.setItem("workspaces", JSON.stringify(newDatabase));
    } catch (error) {
      if (error instanceof z.ZodError) {
        console.error(error.issues);
      }
    }
  },
}));

export default useWorkspaceStore;
