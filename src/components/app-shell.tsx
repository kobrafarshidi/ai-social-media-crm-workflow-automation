"use client";

import { usePathname } from "next/navigation";
import AppSidebar from "@/components/app-sidebar";
import { LanguageProvider, useLanguage } from "@/components/language-provider";

function ShellContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { isFa } = useLanguage();
  return (
    <div className="app-shell" data-route={pathname === "/" ? "dashboard" : "other"} data-language={isFa ? "fa" : "en"}>
      <AppSidebar />
      <div className="app-page">{children}</div>
    </div>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  return <LanguageProvider><ShellContent>{children}</ShellContent></LanguageProvider>;
}
