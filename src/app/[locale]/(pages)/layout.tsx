import type React from "react";
import Footer from "@/components/footer-component/footer-component";
import DevToolsGuard from "@/components/guard/disable-dev-tools";
import NavbarComponent from "@/components/navbar-component/navbar-component";

export default async function PagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-x-clip">
      <NavbarComponent />
      <DevToolsGuard />
      <div className="mx-auto max-w-7xl border-neutral-200 dark:border-neutral-800 md:border-x">
        {children}
        <Footer />
      </div>
    </div>
  );
}
