import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Calendar, FileText } from "lucide-react";
import type { Customer } from "@/data/mockData";

interface CustomerCardProps {
  customer: Customer;
}

export function CustomerCard({ customer }: CustomerCardProps) {
  const recentStudies = customer.studies.slice(0, 3);
  const studyCount = customer.studies.length;
  const activeStudies = customer.studies.filter((s) => s.status === "in_progress").length;

  return (
    <Link to={`/customers/${customer.id}`}>
      <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            {/* Logo/Initials */}
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-background-muted text-text font-semibold text-lg shrink-0">
              {customer.logoInitials}
            </div>

            <div className="flex-1 min-w-0">
              {/* Header */}
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-semibold text-text text-lg truncate">
                  {customer.name}
                </h3>
                <Badge variant="secondary" className="shrink-0">
                  {studyCount} {studyCount === 1 ? "study" : "studies"}
                </Badge>
              </div>

              {/* Customer since */}
              <div className="flex items-center gap-1.5 text-sm text-text-muted mb-3">
                <Building2 className="h-3.5 w-3.5" />
                <span>Customer since {customer.customerSince}</span>
                {activeStudies > 0 && (
                  <>
                    <span className="mx-1">•</span>
                    <Badge variant="default" className="text-xs">
                      {activeStudies} active
                    </Badge>
                  </>
                )}
              </div>

              {/* Preferences */}
              <p className="text-sm text-text-muted mb-4 line-clamp-2">
                {customer.preferences}
              </p>

              {/* Recent studies */}
              {recentStudies.length > 0 && (
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-text-muted uppercase tracking-wide">
                    <FileText className="h-3 w-3" />
                    Recent Studies
                  </div>
                  <div className="space-y-1">
                    {recentStudies.map((study) => (
                      <div
                        key={study.id}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-text truncate mr-2">
                          {study.name}
                        </span>
                        <span className="text-text-muted shrink-0 flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(study.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
