"use client";

import type { ReactNode } from "react";
import { StarField } from "./StarField";

type AppShellProps = {
  children?: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <main className="relative min-h-dvh overflow-hidden">
      <div className="fixed inset-0 bg-black" />
      <div className="relative flex min-h-dvh items-center justify-center">
        <StarField />
        {children}
      </div>
    </main>
  );
}
