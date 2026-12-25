import { FormProvider } from "../../../components/ui/form/formProvider";
import { SignupProvider } from "../../../features/auth/signup/hooks/useSignupContext";
import { SignupForm } from "../../../features/auth/signup/SignupForm";

export default function Signup() {
  return (
    <main className="flex bg-surface-tertiary min-h-screen items-center justify-center p-4">
      <div className="bg-surface border border-border-strong rounded-xl w-full max-w-fit overflow-hidden">
        <FormProvider>
          <SignupProvider>
            <SignupForm />
          </SignupProvider>
        </FormProvider>
      </div>
    </main>
  );
}
