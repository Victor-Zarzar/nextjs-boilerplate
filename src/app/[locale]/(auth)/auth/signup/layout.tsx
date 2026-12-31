import type { ReactNode } from "react";
import AuthWrapper from "@/components/wrapper/auth-wrapper";

export default function SignUpLayout({ children }: { children: ReactNode }) {
  return <AuthWrapper>{children}</AuthWrapper>;
}
