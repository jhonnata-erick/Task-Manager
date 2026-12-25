import { createContext, use, useRef, type RefObject } from "react";
import type { FieldProperties } from "../../../types/formTypes";

interface FormContextInterface {
  formDataRef: RefObject<FormData>;
  formRef: RefObject<HTMLFormElement | null>;
  setFormData: (update: FormData | ((previous: FormData) => FormData)) => void;
}

export type FormData = Record<string, FieldProperties>;

const FormContext = createContext<FormContextInterface | null>(null);

export const useFormContext = () => {
  const context = use(FormContext);
  if (!context) {
    throw new Error("Context not exists");
  }
  return context;
};

export const FormProvider = ({ children }: { children: React.ReactNode }) => {
  const formDataReference = useRef<FormData>({});
  const setFormData = (
    update: FormData | ((previous: FormData) => FormData),
  ) => {
    formDataReference.current =
      typeof update === "function" ? update(formDataReference.current) : update;
  };

  const formReference = useRef<HTMLFormElement | null>(null);

  return (
    <FormContext
      value={{
        formDataRef: formDataReference,
        formRef: formReference,
        setFormData: setFormData,
      }}
    >
      {children}
    </FormContext>
  );
};
