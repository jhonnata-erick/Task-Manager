import type { ProjectId, StatusId, UserId } from "../../../../types/workspace";
import { getCrypto } from "../../../../utils/idgen";

export const createUserId = (): UserId =>
  `u${getCrypto.letters(3)}${getCrypto.numbers(3)}${getCrypto.letters(1)}` as UserId;

export const createProjectId = (userId: UserId): ProjectId =>
  `${userId}-p${getCrypto.numbers(3)}` as ProjectId;

export const createStatusId = (): StatusId =>
  `s-${getCrypto.numbers(6)}` as StatusId;

export const requireNonEmpty = (label: string) => (value: unknown) => {
  if (typeof value === "string" && value.trim().length > 0) {
    return true;
  }
  return `${label} is required`;
};
