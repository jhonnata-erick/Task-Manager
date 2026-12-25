import { useFieldContext } from "./input/provider";

export function FieldWrapper({ children }: Readonly<FieldWrapperProperties>) {
  const { fieldKey, fieldData } = useFieldContext();
  console.log(fieldData);
  return (
    <div className={`grid gap-1 ${fieldData.error ? "text-danger" : ""}`}>
      {fieldData.label && (
        <label className="font-semibold" htmlFor={fieldKey + "Id"}>
          {fieldData.label}
        </label>
      )}
      {children}
      {fieldData.error && (
        <label className="text-sm" htmlFor={fieldKey + "Id"}>
          {fieldData.errorMessage}
        </label>
      )}
    </div>
  );
}
interface FieldWrapperProperties {
  className?: string;
  children: React.ReactNode;
}
