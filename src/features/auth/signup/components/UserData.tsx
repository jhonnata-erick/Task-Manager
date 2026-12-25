import {
  ArrowRight,
  Eye,
  EyeClosed,
  LockKeyholeIcon,
  User,
} from "lucide-react";
import Button from "../../../../components/ui/button/button";
import { ToggledButton } from "../../../../components/ui/button/toggledButton";
import { FieldWrapper } from "../../../../components/ui/form/FieldWrapper";
import { Input } from "../../../../components/ui/form/input/input";
import { FieldProvider } from "../../../../components/ui/form/input/provider";
import { InputText } from "../../../../components/ui/form/inputText";
import { useState } from "react";
import { useSignupContext } from "../hooks/useSignupContext";
import { requireNonEmpty } from "../utils/workspaceBuilding";

export function UserDataStep() {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const { userData } = useSignupContext();
  return (
    <>
      <InputText
        icon={<User className="text-text-secondary" />}
        className="border border-border rounded-sm px-2 py-1.5 font-normal"
        label="Username"
        name="username"
        defaultValue={userData.username}
        fieldValidation={requireNonEmpty("Username")}
      />
      <FieldProvider
        label="Password"
        name="password"
        fieldValidation={requireNonEmpty("Password")}
      >
        <FieldWrapper>
          <Input
            icon={<LockKeyholeIcon className="text-text-secondary" />}
            className="border border-border rounded-sm px-2 py-1.5 font-normal"
            type={showPassword ? "text" : "password"}
            defaultValue={userData.password}
          >
            <ToggledButton
              type="button"
              onClick={(_event, active) => setShowPassword(!active)}
              actived={<Eye size={20} strokeWidth={2} />}
              inactived={<EyeClosed size={20} strokeWidth={2} />}
              className="p-1 flex justify-center rounded-xl items-center hover:bg-surface-tertiary"
            />
          </Input>
        </FieldWrapper>
      </FieldProvider>
      <Button
        type="submit"
        variant="primary"
        className="flex items-center justify-center gap-2 mt-2"
      >
        Next
        <ArrowRight size={18} />
      </Button>
    </>
  );
}
