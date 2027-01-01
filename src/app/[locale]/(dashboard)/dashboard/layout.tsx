import { AdminProfileMenu } from "@/components/admin-sidebar/admin-profile-menu";
import { AdminSidebar } from "@/components/admin-sidebar/admin-sidebar";
import { dashboardCommandLinks } from "@/components/command-links/command-links";
import CommandPalette from "@/components/command-palette/command-palette";
import DevToolsGuard from "@/components/guard/disable-dev-tools";
import LanguageToggle from "@/components/lang-toggle/lang-toggle";
import ToggleButton from "@/components/toggle-mode/toggle-mode";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { requireSession } from "@/lib/auth/guard";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireSession();

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AdminSidebar user={session.user} />
      <SidebarInset className="min-w-0">
        <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center border-b bg-background">
          <div className="flex w-full items-center gap-2 px-4 lg:px-6">
            <SidebarTrigger className="-ml-1 size-5" />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
            <div className="ml-auto flex items-center gap-2">
              <CommandPalette
                links={dashboardCommandLinks}
                showSettings={false}
              />
              <LanguageToggle />
              <ToggleButton />
              <AdminProfileMenu user={session.user} />
            </div>
          </div>
        </header>
        <DevToolsGuard unauthorizedPath="/admin/unauthorized" />
        <main className="@container/main flex flex-1 flex-col">
          <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 lg:px-6">
            {children}
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
