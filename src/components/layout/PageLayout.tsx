import type { ReactNode } from "react";
import { Header } from "./Header";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageLayoutProps {
  children: ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "full";
}

const maxWidthClasses = {
  sm: "max-w-2xl",
  md: "max-w-3xl",
  lg: "max-w-5xl",
  xl: "max-w-6xl",
  "2xl": "max-w-7xl",
  full: "max-w-full",
};

export function PageLayout({ children, breadcrumbs, maxWidth = "2xl" }: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-background-subtle">
      <Header breadcrumbs={breadcrumbs} />
      <main className={`mx-auto px-6 py-8 ${maxWidthClasses[maxWidth]}`}>
        {children}
      </main>
    </div>
  );
}
