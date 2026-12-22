import { ChevronDown } from "lucide-react";
import {
  OverlayProvider,
  useOverlayContext,
} from "../../../../components/ui/overlay/OverlayProvider";
import { OverlayTrigger } from "../../../../components/ui/overlay/OverlayTrigger";
import OverlayContent from "../../../../components/ui/overlay/OverlayContent";
import type { AppColors, HexColor } from "../../../../types/workspace";

interface StatusColorPickerProperties {
  readonly statusId: string;
  readonly value: HexColor;
  readonly colors: AppColors;
  readonly onChange: (color: HexColor) => void;
}

function ColorPickerContent({
  value,
  colors,
  onChange,
}: Omit<StatusColorPickerProperties, "statusId">) {
  const { isOpen, close } = useOverlayContext();

  return (
    <>
      <OverlayTrigger
        aria-label="Select status color"
        className="flex items-center gap-1 rounded-sm px-1 py-0.5 hover:bg-surface-secondary transition-colors cursor-pointer"
      >
        <span
          className="size-3.5 shrink-0 rounded-full border border-black/10"
          style={{ backgroundColor: value }}
        />
        <ChevronDown
          size={14}
          className={`text-text-tertiary transition-transform duration-150 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </OverlayTrigger>

      <OverlayContent
        id="status-color-picker"
        className="grid grid-cols-5 gap-1.5 rounded-md border border-border bg-surface p-2 shadow-md"
      >
        {Object.entries(colors).map(([name, hex]) => {
          const isSelected = value.toLowerCase() === hex.toLowerCase();
          return (
            <button
              key={name}
              type="button"
              aria-label={`Select ${name} color`}
              onClick={() => {
                onChange(hex);
                close();
              }}
              className={`size-5 rounded-full border transition-transform hover:scale-110 cursor-pointer ${
                isSelected
                  ? "border-text-primary ring-2 ring-text-primary/20"
                  : "border-black/10"
              }`}
              style={{ backgroundColor: hex }}
            />
          );
        })}
      </OverlayContent>
    </>
  );
}

export function StatusColorPicker({
  statusId,
  value,
  colors,
  onChange,
}: StatusColorPickerProperties) {
  return (
    <OverlayProvider key={statusId} position="relative">
      <ColorPickerContent value={value} colors={colors} onChange={onChange} />
    </OverlayProvider>
  );
}
