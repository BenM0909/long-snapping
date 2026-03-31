import type { ReactNode } from "react";

import { SiteNavigation } from "@/components/layout/site-navigation";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto min-h-screen max-w-[1600px] px-4 py-6 md:px-6 xl:px-8">
      <div className="grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
        <SiteNavigation />
        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
}

