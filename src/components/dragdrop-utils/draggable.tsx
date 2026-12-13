import { useDraggable } from "@dnd-kit/react";

interface DraggableProperties {
  readonly children: React.ReactNode;
  readonly id: string;
}

export function Draggable({ children, id }: DraggableProperties) {
  const { ref } = useDraggable({ id });
  return <div ref={ref}>{children}</div>;
}
