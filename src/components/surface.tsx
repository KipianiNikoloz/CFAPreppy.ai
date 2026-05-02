import type { ReactNode } from "react";

export function PageGrid({ children }: { children: ReactNode }) {
  return <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_22rem]">{children}</div>;
}

export function Stack({ children }: { children: ReactNode }) {
  return <div className="flex min-w-0 flex-col gap-4">{children}</div>;
}
