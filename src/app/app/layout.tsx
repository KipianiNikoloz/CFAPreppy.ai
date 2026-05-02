import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { ProductShell } from "@/components/product-shell";
import { getServerSession } from "@/lib/auth/server";

export default async function LearnerLayout({ children }: { children: ReactNode }) {
  const session = await getServerSession();
  if (!session) redirect("/sign-in");

  return (
    <ProductShell session={session} section="Dashboard">
      {children}
    </ProductShell>
  );
}
