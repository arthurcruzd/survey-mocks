import type { ReactNode } from "react";
import { Header } from "./Header";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface WizardStep {
  id: string;
  label: string;
}

interface WizardLayoutProps {
  children: ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  steps: WizardStep[];
  currentStep: string;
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

export function WizardLayout({
  children,
  breadcrumbs,
  steps,
  currentStep,
  maxWidth = "xl",
}: WizardLayoutProps) {
  const currentIndex = steps.findIndex((s) => s.id === currentStep);

  return (
    <div className="min-h-screen bg-background-subtle">
      <Header breadcrumbs={breadcrumbs} />

      {/* Step indicator */}
      <div className="border-b border-border bg-background">
        <div className={`mx-auto px-6 py-4 ${maxWidthClasses[maxWidth]}`}>
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const isCompleted = index < currentIndex;
              const isCurrent = index === currentIndex;
              const isUpcoming = index > currentIndex;

              return (
                <div key={step.id} className="flex items-center flex-1">
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium transition-colors",
                        isCompleted && "bg-primary text-white",
                        isCurrent && "bg-primary text-white",
                        isUpcoming && "bg-background-muted text-text-muted border border-border"
                      )}
                    >
                      {isCompleted ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        index + 1
                      )}
                    </div>
                    <span
                      className={cn(
                        "text-sm font-medium",
                        isCurrent && "text-text",
                        !isCurrent && "text-text-muted"
                      )}
                    >
                      {step.label}
                    </span>
                  </div>

                  {index < steps.length - 1 && (
                    <div
                      className={cn(
                        "flex-1 h-px mx-4",
                        index < currentIndex ? "bg-primary" : "bg-border"
                      )}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <main className={`mx-auto px-6 py-8 ${maxWidthClasses[maxWidth]}`}>
        {children}
      </main>
    </div>
  );
}
