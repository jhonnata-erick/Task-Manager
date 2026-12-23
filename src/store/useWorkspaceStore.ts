import { create } from "zustand";
import {
  databaseSchema,
  projectIdSchema,
  projectSchema,
  statusesArraySchema,
  tasksArraySchema,
  userIdSchema,
  type Project,
  type WorkspaceStore,
} from "../types/workspace";
import getDBfromLocalStorage from "../utils/GetDatabase";
import z from "zod";

const useWorkspaceStore = create<WorkspaceStore>((set, get) => ({
  userId: undefined,
  projectId: undefined,
  color: "",
  defaultColors: {
    green: "#4BCE97",
    yellow: "#F5CD47",
    orange: "#FAA53D",
    red: "#F87168",
    purple: "#B881F5",
    blue: "#579DFF",
    sky: "#6CC3E0",
    lime: "#94C748",
    pink: "#E774BB",
    gray: "#8590A2",
  },
  appColors: {},
  workspaceName: "",
  title: "",
  tasks: [],
  statuses: [],
  priorities: [
    { title: "None", color: "#9CA3AF" },
    { title: "Low", color: "#3B82F6" },
    { title: "Medium", color: "#F59E0B" },
    { title: "High", color: "#F97316" },
    { title: "Urgent", color: "#EF4444" },
  ],
  application: {
    buildDatabase: (parameters) => {
      try {
        const validWorkspace = databaseSchema.parse(parameters);
        get().updateDb(validWorkspace);
      } catch (error) {
        if (error instanceof z.ZodError) {
          console.error(error.issues);
        }
      }
    },
    setWorkspaceData: (id) => {
      const database = getDBfromLocalStorage();
      if (!database) {
        throw new Error("no database", {
          cause: "database do not exist on local storage",
        });
      }
      try {
        const projectId = projectIdSchema.parse(id);
        const searchResult: Project | undefined = database.projects[projectId];
        if (!searchResult) throw new Error("404");
        const project: Project = projectSchema.parse(searchResult);
        const userId = userIdSchema.parse(projectId.split("-p")[0]);
        set({
          userId: userId,
          projectId: id,
          workspaceName: database.workspaceName,
          title: project.title,
          tasks: project.tasks,
          statuses: project.statuses,
        });
      } catch (error) {
        if (error instanceof z.ZodError) {
          return console.error(error.issues);
        }
        throw error;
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

  updateDb: (database_) => {
    if (database_) {
      localStorage.setItem("workspaces", JSON.stringify(database_));
    }

    const { projectId, color, title, tasks, statuses } = get();

    try {
      const database = databaseSchema.parse(getDBfromLocalStorage());

      const currentProject = projectSchema.parse({
        id: projectId,
        color,
        type: "project",
        title,
        tasks,
        statuses,
      });
      const newDatabase = {
        ...database,
        projects: {
          ...database.projects,
          [currentProject.id]: currentProject,
        },
      };

      console.log(`salvo:`, currentProject);
      localStorage.setItem("workspaces", JSON.stringify(newDatabase));
    } catch (error) {
      if (error instanceof z.ZodError) {
        console.error(error.issues);
      }
    }
  },
}));

export default useWorkspaceStore;
