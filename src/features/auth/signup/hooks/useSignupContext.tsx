import {
  createContext,
  use,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import useWorkspaceStore from "../../../../store/useWorkspaceStore";
import type { AppColors, HexColor } from "../../../../types/workspace";
import { createStatusId } from "../utils/workspaceBuilding";

interface UserDataStep {
  username: string;
  password: string;
}
interface ProjectStep {
  title: string;
  statuses: ProjectStatuses;
}
type ProjectStatuses = { id: `s-${number}`; title: string; color: HexColor }[];
interface SignUpContextInterface {
  formStep: 1 | 2;
  setFormStep: Dispatch<SetStateAction<1 | 2>>;
  defaultColors: AppColors;
  userData: UserDataStep;
  setUserData: Dispatch<SetStateAction<UserDataStep>>;
  projectData: ProjectStep;
  setProjectData: Dispatch<SetStateAction<ProjectStep>>;
}

const SignUpContext = createContext<SignUpContextInterface | null>(null);

export const useSignupContext = () => {
  const context = use(SignUpContext);
  if (!context) throw new Error("signup context not available");
  return context;
};

export function SignupProvider({ children }: { readonly children: ReactNode }) {
  const defaultColors = useWorkspaceStore((state) => state.defaultColors);

  const [userData, setUserData] = useState<UserDataStep>({
    username: "",
    password: "",
  });
  const [projectData, setProjectData] = useState<ProjectStep>(() => ({
    title: "",
    statuses: [
      { id: createStatusId(), title: "To do", color: defaultColors["gray"] },
      {
        id: createStatusId(),
        title: "In Progress",
        color: defaultColors["purple"],
      },
      { id: createStatusId(), title: "Done", color: defaultColors["green"] },
    ],
  }));
  const [formStep, setFormStep] = useState<1 | 2>(1);
  return (
    <SignUpContext
      value={{
        formStep,
        setFormStep,
        defaultColors,
        userData,
        setUserData,
        projectData,
        setProjectData,
      }}
    >
      {children}
    </SignUpContext>
  );
}
