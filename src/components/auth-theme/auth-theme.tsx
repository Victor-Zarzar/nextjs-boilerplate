import type { LucideIcon } from "lucide-react";
import { CardHeader, CardTitle } from "@/components/ui/card";

export const theme = {
  card: "w-full max-w-md mx-auto gap-0 p-0 overflow-hidden rounded-xl border border-gray-200 dark:border-stone-800 bg-white/95 dark:bg-stone-950/95 backdrop-blur-sm shadow-2xl",
  content: "px-5 py-5",
  footer:
    "flex flex-col sm:flex-row gap-2.5 px-5 py-4 [.border-t]:pt-4 border-t border-gray-200 dark:border-stone-800 bg-gray-50/80 dark:bg-stone-900/50",
  bleed: "-mx-5 -mb-5",
  primary:
    "w-full sm:flex-1 bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white dark:text-gray-200 shadow-md hover:shadow-lg transition-all duration-200 font-medium",
  secondary:
    "w-full sm:flex-1 bg-gray-200 hover:bg-gray-300 dark:bg-stone-800 dark:hover:bg-stone-700 text-gray-700 dark:text-gray-300 font-medium transition-all duration-200",
  link: "text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 underline underline-offset-2",
  input: "focus-visible:border-blue-500 focus-visible:ring-blue-500/40",
};

export function AuthHeader({
  icon: Icon,
  title,
}: {
  icon: LucideIcon;
  title: string;
}) {
  return (
    <CardHeader className="flex flex-row items-center gap-3 px-5 py-4 [.border-b]:pb-4 border-b border-gray-200 dark:border-stone-800 bg-linear-to-r from-blue-50/50 to-purple-50/50 dark:from-blue-950/20 dark:to-purple-950/20">
      <div className="shrink-0 size-10 rounded-full bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center">
        <Icon className="size-5 text-white" />
      </div>
      <CardTitle className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        {title}
      </CardTitle>
    </CardHeader>
  );
}
