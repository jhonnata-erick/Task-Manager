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
export const userIdSchema = z.custom<`u${string}${number}${string}`>(
  (value) =>
    typeof value === "string" && /^u[a-zA-Z]{3}\d{3}[a-zA-Z]$/.test(value),
);
export type UserId = z.infer<typeof userIdSchema>;

export const projectIdSchema = z.custom<`${UserId}-p${number}`>(
  (value) =>
    typeof value === "string" &&
    /^u[a-zA-Z]{3}\d{3}[a-zA-Z]-p\d{3}$/.test(value),
);
export type ProjectId = z.infer<typeof projectIdSchema>;

export const statusIdSchema = z.custom<`s-${number}`>(
  (value) => typeof value === "string" && /^s-\d{6}$/.test(value),
);
export type StatusId = z.infer<typeof statusIdSchema>;

export const taskIdSchema = z.custom<`t-${number}`>(
  (value) => typeof value === "string" && /^t-\d{6}$/.test(value),
);
export type TaskId = z.infer<typeof taskIdSchema>;
// ============================================================
// App default colors
// ============================================================

export const hexColorSchema = z.custom<`#${string | number}`>((value) => {
  return (
    typeof value === "string" &&
    /^#([0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(value)
  );
});
export type HexColor = z.infer<typeof hexColorSchema>;

export const appColorsSchema = z.record(z.string(), hexColorSchema);
export type AppColors = z.infer<typeof appColorsSchema>;

export const defaultColorsSchema = z.literal([
  "green",
  "yellow",
  "orange",
  "red",
  "purple",
  "blue",
  "sky",
  "lime",
  "pink",
  "gray",
]);
export type DefaultColors = z.infer<typeof defaultColorsSchema>;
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

export const tasksArraySchema = z.array(taskSchema);
export type TasksArray = z.infer<typeof tasksArraySchema>;

// ============================================================
// Status
// ============================================================
export const statusSchema = z.object({
  id: statusIdSchema,
  type: z.literal("status"),
  title: z.string(),
  tasks: z.array(taskIdSchema),
  color: hexColorSchema,
});
export type Status = z.infer<typeof statusSchema>;

export const statusesArraySchema = z.array(statusSchema);
export type StatusesArray = z.infer<typeof statusesArraySchema>;

// ============================================================
// Project
// ============================================================
export const projectSchema = z.object({
  id: projectIdSchema,
  color: z.string(),
  type: z.literal("project"),
  title: z.string(),
  tasks: tasksArraySchema,
  statuses: statusesArraySchema,
});
export type Project = z.infer<typeof projectSchema>;

export const projectsRecordSchema = z.record(projectIdSchema, projectSchema);
export type ProjectsRecord = z.infer<typeof projectsRecordSchema>;

// ============================================================
// Database
// ============================================================
export const databaseSchema = z.object({
  id: userIdSchema,
  username: z.string(),
  password: z.string(),
  workspaceName: z.string(),
  projects: projectsRecordSchema,
});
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
export type boardViews = z.infer<typeof viewsSchema>;

// ============================================================
// setStateCallback helper
// ============================================================
type SetStateCallback<T> = (data: T) => T;

// ============================================================
// WorkspaceStore
// ============================================================
export const workspaceStoreSchema = z.object({
  userId: userIdSchema.optional(),
  projectId: projectIdSchema.optional(),
  color: z.string(),
  defaultColors: z.record(defaultColorsSchema, hexColorSchema),
  appColors: appColorsSchema,
  workspaceName: z.string(),
  title: z.string(),
  tasks: tasksArraySchema,
  statuses: statusesArraySchema,
  priorities: z.array(prioritySchema),
  application: z.object({
    buildDatabase: z.custom<(parameters: Database) => void>(),

    setWorkspaceData: z.custom<(id: ProjectId) => void>(),

    setTasks: z.custom<(callback: SetStateCallback<TasksArray>) => void>(),

    setStatuses:
      z.custom<(callback: SetStateCallback<StatusesArray>) => void>(),
  }),
  updateDb: z.custom<(database?: Database) => void>(),
});
export type WorkspaceStore = z.infer<typeof workspaceStoreSchema>;
