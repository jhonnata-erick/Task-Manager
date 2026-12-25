import { X } from "lucide-react";
import { OverlayProvider, useOverlayContext } from "../overlay/OverlayProvider";
import {
  OverlayTrigger,
  type OverlayTriggerProperties,
} from "../overlay/OverlayTrigger";
import OverlayContent from "../overlay/OverlayContent";

interface ModalProperties {
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}
export function ModalContent({
  title,
  children,
  footer,
}: Readonly<ModalProperties>) {
  const { close } = useOverlayContext();
  return (
    <OverlayContent id="modal" darkerBg>
      <div className="w-full max-w-md rounded-lg bg-surface p-6 shadow-xl">
        <div className="flex items-center justify-between pb-3">
          <h3 className="text-xl font-semibold text-text-primary">{title}</h3>
          <button
            onClick={() => close()}
            className="text-text-primary hover:text-text-tertiary"
          >
            <X />
          </button>
        </div>
        <div className="mt-4">{children}</div>
        <div className="mt-6 flex justify-end gap-3">{footer}</div>
      </div>
    </OverlayContent>
  );
}
export function ModalTrigger({
  children,
  className = "",
  ...properties
}: Readonly<OverlayTriggerProperties>) {
  return (
    <OverlayTrigger {...properties} className={className}>
      {children}
    </OverlayTrigger>
  );
}
export function ModalProvider({
  children,
  closeOn = "clickout",
}: Readonly<{
  children: React.ReactNode;
  closeOn?: "clickout" | "closeBtn" | "timeover";
}>) {
  return <OverlayProvider closeOn={closeOn}>{children}</OverlayProvider>;
}
