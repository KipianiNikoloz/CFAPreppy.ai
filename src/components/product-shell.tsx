"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import {
  BarChart3Icon,
  BellIcon,
  BookOpenIcon,
  ClipboardListIcon,
  GaugeIcon,
  LogOutIcon,
  SearchIcon,
  ShieldCheckIcon,
  TargetIcon,
  TimerIcon,
  UserCircleIcon,
} from "lucide-react";
import type { AppSession } from "@/lib/auth/session";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const navItems = [
  { label: "Dashboard", href: "/app/dashboard", icon: GaugeIcon },
  { label: "Study Guide", href: "/app/study", icon: BookOpenIcon },
  { label: "Practice", href: "/app/practice", icon: ClipboardListIcon },
  { label: "Mock Exams", href: "/app/mock", icon: TimerIcon },
  { label: "Review", href: "/app/review", icon: TargetIcon },
  { label: "Analytics", href: "/app/analytics", icon: BarChart3Icon },
];

export function ProductShell({
  children,
  session,
  section = "Dashboard",
}: {
  children: ReactNode;
  session: AppSession;
  section?: string;
}) {
  const pathname = usePathname();
  const activeItem = navItems.find((item) => pathname.startsWith(item.href));
  const activeSection = section === "Admin" ? "Admin" : activeItem?.label ?? section;

  return (
    <main className="min-h-svh bg-background text-foreground">
      <div className="grid min-h-svh lg:grid-cols-[17rem_1fr]">
        <aside className="hidden border-r border-border bg-card/60 lg:flex lg:flex-col">
          <Link href="/app/dashboard" className="flex h-16 items-center gap-3 px-5">
            <div className="flex size-9 items-center justify-center rounded-md border border-border bg-primary text-primary-foreground">
              <ShieldCheckIcon data-icon />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">CFA Preppy</p>
              <p className="truncate text-xs text-muted-foreground">Level I cockpit</p>
            </div>
          </Link>
          <Separator />
          <nav className="flex flex-1 flex-col gap-1 px-3 py-4">
            {navItems.map((item) => (
              <Button key={item.href} asChild variant={activeSection === item.label ? "secondary" : "ghost"} className="justify-start">
                <Link href={item.href}>
                  <item.icon data-icon="inline-start" />
                  {item.label}
                </Link>
              </Button>
            ))}
            {session.role === "admin" ? (
              <Button asChild variant="ghost" className="justify-start">
                <Link href="/admin/questions">
                  <ShieldCheckIcon data-icon="inline-start" />
                  Admin
                </Link>
              </Button>
            ) : null}
          </nav>
          <div className="border-t border-border p-4">
            <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
              <span>V1 scope</span>
              <Badge variant="outline">Free</Badge>
            </div>
            <p className="mt-2 truncate text-sm font-medium">{session.email}</p>
            <p className="text-xs text-muted-foreground">Account required access</p>
          </div>
        </aside>

        <section className="flex min-w-0 flex-col">
          <header className="flex min-h-16 items-center justify-between gap-3 border-b border-border bg-background/86 px-4 backdrop-blur md:px-6">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>CFA Level I</span>
                <span>/</span>
                <span>{activeSection}</span>
              </div>
              <h1 className="truncate text-base font-semibold md:text-lg">{activeSection}</h1>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" aria-label="Search">
                <SearchIcon data-icon />
              </Button>
              <Button variant="outline" size="icon" aria-label="Notifications">
                <BellIcon data-icon />
              </Button>
              <Button variant="outline" size="icon" aria-label="Profile">
                <UserCircleIcon data-icon />
              </Button>
              <form action="/api/auth/sign-out" method="post">
                <Button variant="ghost" size="icon" aria-label="Sign out">
                  <LogOutIcon data-icon />
                </Button>
              </form>
            </div>
          </header>

          <div className="flex-1 p-4 md:p-6">{children}</div>
        </section>
      </div>
    </main>
  );
}
