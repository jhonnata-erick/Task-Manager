import { useDroppable } from "@dnd-kit/react";

interface DroppableProperties {
  readonly children: React.ReactNode;
  readonly id: string;
}

export function Droppable({ children, id }: DroppableProperties) {
  const { ref } = useDroppable({ id });
  return <div ref={ref}>{children}</div>;
}
