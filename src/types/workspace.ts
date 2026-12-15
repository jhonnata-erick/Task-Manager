import { z } from "zod";

export const priorityList = [
  "None",
  "Low",
  "Medium",
  "High",
  "Urgent",
] as const;

export const priorityColors = [
  "#9CA3AF",
  "#3B82F6",
  "#F59E0B",
  "#F97316",
  "#EF4444",
] as const;

export const priorityListSchema = z.enum(priorityList);
export const priorityColorsSchema = z.enum(priorityColors);

export type priorities = z.infer<typeof priorityListSchema>;
export type priorityColors = z.infer<typeof priorityColorsSchema>;

export const prioritySchema = z.object({
  title: priorityListSchema,
  color: priorityColorsSchema,
});
export type Priority = z.infer<typeof prioritySchema>;

// ============================================================
// ID helpers
// ============================================================
export const workspaceIdSchema = z.custom<`workspace-${number}`>(
  (value) => typeof value === "string" && /^workspace-\d+$/.test(value),
);
export const projectIdSchema = z.custom<`project-${number}`>(
  (value) => typeof value === "string" && /^project-\d+$/.test(value),
);
export const statusIdSchema = z.custom<`status-${number}`>(
  (value) => typeof value === "string" && /^status-\d+$/.test(value),
);
export const taskIdSchema = z.custom<`task-${number}`>(
  (value) => typeof value === "string" && /^task-\d+$/.test(value),
);

// ============================================================
// Task
// ============================================================
export const taskSchema = z.object({
  id: taskIdSchema,
  type: z.literal("task"),
  title: z.string(),
  dueDate: z.string().optional(),
  createdAt: z.string(),
  updatedAt: z.string().optional(),
  completedAt: z.string().optional(),
  priority: prioritySchema,
  description: z.string().optional(),
});
export type Task = z.infer<typeof taskSchema>;

// ============================================================
// Status
// ============================================================
export const statusSchema = z.object({
  id: statusIdSchema,
  type: z.literal("status"),
  title: z.string(),
  tasks: z.array(taskIdSchema),
  color: z.string(),
});
export type Status = z.infer<typeof statusSchema>;

// ============================================================
// Project
// ============================================================
export const projectSchema = z.object({
  id: projectIdSchema,
  color: z.string(),
  type: z.literal("project"),
  title: z.string(),
  tasks: z.array(taskIdSchema),
  statuses: z.array(statusIdSchema),
});
export type Project = z.infer<typeof projectSchema>;

// ============================================================
// Record schemas (árvores indexadas pelo ID)
// ============================================================
export const tasksArraySchema = z.array(taskSchema);
export type TasksArray = z.infer<typeof tasksArraySchema>;

export const statusesArraySchema = z.array(statusSchema);
export type StatusesArray = z.infer<typeof statusesArraySchema>;

export const projectsRecordSchema = z.record(projectIdSchema, projectSchema);
export type ProjectsRecord = z.infer<typeof projectsRecordSchema>;

// ============================================================
// Workspace
// ============================================================
export const workspaceSchema = z.object({
  id: workspaceIdSchema,
  type: z.literal("workspace"),
  title: z.string(),
  tasks: tasksArraySchema,
  statuses: statusesArraySchema,
  projects: projectsRecordSchema,
});
export type Workspace = z.infer<typeof workspaceSchema>;

// ============================================================
// Database
// ============================================================
export const databaseSchema = z.record(workspaceIdSchema, workspaceSchema);
export type Database = z.infer<typeof databaseSchema>;

// ============================================================
// createTaskArguments
// ============================================================
export const createTaskArgumentsSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  dueDate: z.string().optional(),
  priority: priorityListSchema,
  workspaceId: z.string(),
  status: z.string(),
});
export type createTaskArguments = z.infer<typeof createTaskArgumentsSchema>;

// ============================================================
// CheckItem
// ============================================================
export const checkItemSchema = z.object({
  id: z.number(),
  name: z.string(),
  checked: z.boolean(),
  priority: z.number(),
});
export type CheckItem = z.infer<typeof checkItemSchema>;

// ============================================================
// views
// ============================================================
export const viewsSchema = z.enum(["overview", "list", "kanban", "graph"]);
export type views = z.infer<typeof viewsSchema>;

// ============================================================
// setStateCallback helper
// ============================================================
type SetStateCallback<T> = (data: T) => T;

// ============================================================
// WorkspaceStore
// ============================================================
export const workspaceStoreSchema = z.object({
  id: z.custom<`workspace-${number}` | "">((value) => {
    return (
      typeof value === "string" &&
      (/^workspace-\d+$/.test(value) || value === "")
    );
  }),
  title: z.string(),
  tasks: tasksArraySchema,
  statuses: statusesArraySchema,
  projects: projectsRecordSchema,
  priorities: z.array(prioritySchema),
  application: z.object({
    buildWorkspace:
      z.custom<
        (parameters: {
          id: `workspace-${number}`;
          title: string;
          tasks: TasksArray;
          statuses: StatusesArray;
          projects: ProjectsRecord;
        }) => void
      >(),

    setWorkspaceData: z.custom<(id: `workspace-${number}`) => void>(),

    setProjects:
      z.custom<(callback: SetStateCallback<ProjectsRecord>) => void>(),
    setTasks: z.custom<(callback: SetStateCallback<TasksArray>) => void>(),

    setStatuses:
      z.custom<(callback: SetStateCallback<StatusesArray>) => void>(),
  }),
  updateDb: z.custom<(workspace?: Workspace) => void>(),
});
export type WorkspaceStore = z.infer<typeof workspaceStoreSchema>;
