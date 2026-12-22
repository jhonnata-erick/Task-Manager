import type { DetailedHTMLProps, FormHTMLAttributes, SubmitEvent } from "react";
import { useFormContext } from "./formProvider";
import type { FieldProperties } from "../../../types/formTypes";

interface FormProperties extends Omit<
  DetailedHTMLProps<FormHTMLAttributes<HTMLFormElement>, HTMLFormElement>,
  "onSubmit"
> {
  children: React.ReactNode;
  onSubmit?: (
    event: SubmitEvent<HTMLFormElement>,
    formData: Record<string, FieldProperties>,
    validInputs: Record<
      string,
      | string
      | true
      | ((value: string | number | readonly string[]) => string | true)
      | undefined
    >,
  ) => void;
  autoExecuteValidation?: boolean;
}
export class InputError extends Error {
  field: string;
  message: string;
  constructor(field: string, message: string) {
    super();
    this.field = field;
    this.message = message;
  }
}
export const Form = ({
  children,
  onSubmit,
  autoExecuteValidation,
  ...properties
}: Readonly<FormProperties>) => {
  const { formRef, formDataRef, setFormData } = useFormContext();
  return (
    <form
      {...properties}
      onSubmit={(submitEvent) => {
        if (onSubmit) {
          const keyParsFormData = Object.entries(formDataRef.current);
          const validations = keyParsFormData.map((each) => {
            const key = each[0];
            const object = each[1];
            if (!autoExecuteValidation) {
              return [key, object.validation];
            }
            const validation = object.validation
              ? object.validation(object.value)
              : undefined;

            if (typeof validation === "string") {
              const setFieldError = formDataRef.current[key].setFieldError;
              if (setFieldError) setFieldError(validation);
              setFormData({
                ...formDataRef.current,
                [key]: {
                  ...formDataRef.current[key],
                  error: true,
                  errorMessage: validation,
                },
              });
            }
            return [key, validation];
          });
          const validationsObject: Record<
            string,
            | string
            | ((value?: string | number | readonly string[]) => string | true)
            | undefined
          > = Object.fromEntries(validations);
          onSubmit(submitEvent, formDataRef.current, validationsObject);
        }
      }}
      ref={formRef}
    >
      {children}
    </form>
  );
};
