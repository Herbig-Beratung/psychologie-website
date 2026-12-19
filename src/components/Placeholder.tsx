import type { ReactNode } from "react";

export default function Placeholder({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <span className="inline rounded-md border border-dashed border-secondary/60 bg-secondary-light px-1.5 py-0.5 text-secondary font-medium">
      {children}
    </span>
  );
}
