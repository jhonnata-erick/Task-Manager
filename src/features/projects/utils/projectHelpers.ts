import type {
  AppColors,
  HexColor,
  ProjectId,
  StatusId,
  UserId,
} from "../../../types/workspace";
import { getCrypto } from "../../../utils/idgen";

export interface StatusDraft {
  id: StatusId;
  title: string;
  color: HexColor;
}

export const createUserId = (): UserId =>
  `u${getCrypto.letters(3)}${getCrypto.numbers(3)}${getCrypto.letters(1)}` as UserId;

export const createProjectId = (userId: UserId): ProjectId =>
  `${userId}-p${getCrypto.numbers(3)}` as ProjectId;

export const createStatusId = (): StatusId =>
  `s-${getCrypto.numbers(6)}` as StatusId;

export const createDefaultStatuses = (
  defaultColors: AppColors,
): StatusDraft[] => [
  { id: createStatusId(), title: "To Do", color: defaultColors.gray },
  {
    id: createStatusId(),
    title: "In Progress",
    color: defaultColors.purple,
  },
  { id: createStatusId(), title: "Done", color: defaultColors.green },
];

export const requireNonEmpty = (label: string) => (value: unknown) => {
  if (typeof value === "string" && value.trim().length > 0) {
    return true;
  }
  return `${label} is required`;
};
