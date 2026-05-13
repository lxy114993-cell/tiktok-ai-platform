"use client";

import { usePathname } from "next/navigation";
import { TopNav } from "@/components/TopNav";
import { Sidebar } from "@/components/Sidebar";
import { RegisterModal } from "@/components/RegisterModal";
import type { ReactNode } from "react";

export function MainLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isWorkbench = ["/image", "/video", "/history"].includes(pathname);
  const isHome = pathname === "/";

  return (
    <>
      <TopNav />
      {isWorkbench && <Sidebar />}
      <RegisterModal />
      <main
        className={`pt-16 min-h-screen ${
          isHome ? "" : isWorkbench ? "pl-[72px]" : "px-8"
        }`}
      >
        {children}
      </main>
    </>
  );
}
