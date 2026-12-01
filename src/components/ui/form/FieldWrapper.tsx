import { useFieldContext } from "./input/provider";

export function FieldWrapper({
  id,
  children,
}: Readonly<FieldWrapperProperties>) {
  const { fieldKey, fieldData } = useFieldContext();
  return (
    <div className={`grid gap-1 ${fieldData.error ? "text-danger" : ""}`}>
      {fieldData.label && (
        <label htmlFor={id || fieldKey + "Id"}>{fieldData.label}</label>
      )}
      {children}
      {fieldData.error && (
        <label className="text-sm" htmlFor={id || fieldKey + "Id"}>
          {fieldData.errorMessage}
        </label>
      )}
    </div>
  );
}
interface FieldWrapperProperties {
  className?: string;
  children: React.ReactNode;
  id?: string;
}
