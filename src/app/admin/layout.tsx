import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { ProductShell } from "@/components/product-shell";
import { getServerSession } from "@/lib/auth/server";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await getServerSession();
  if (!session || session.role !== "admin") redirect("/app/dashboard");

  return (
    <ProductShell session={session} section="Admin">
      {children}
    </ProductShell>
  );
}
