import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { PageLayout } from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getCustomerById } from "@/data/mockData";
import {
  Search,
  Plus,
  Calendar,
  FileText,
  Building2,
  ChevronRight,
  Beaker,
} from "lucide-react";

const statusColors = {
  draft: "secondary",
  in_progress: "default",
  completed: "success",
} as const;

const statusLabels = {
  draft: "Draft",
  in_progress: "In Progress",
  completed: "Completed",
};

export function CustomerDashboard() {
  const { customerId } = useParams<{ customerId: string }>();
  const customer = getCustomerById(customerId || "");
  const [searchQuery, setSearchQuery] = useState("");

  if (!customer) {
    return (
      <PageLayout>
        <div className="text-center py-16">
          <h2 className="text-xl font-semibold text-text mb-2">
            Customer not found
          </h2>
          <p className="text-text-muted mb-4">
            The customer you're looking for doesn't exist.
          </p>
          <Button asChild>
            <Link to="/">Back to Customers</Link>
          </Button>
        </div>
      </PageLayout>
    );
  }

  const filteredStudies = customer.studies.filter((study) =>
    study.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const recentStudies = [...customer.studies]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 4);

  const breadcrumbs = [
    { label: "Customers", href: "/" },
    { label: customer.name },
  ];

  return (
    <PageLayout breadcrumbs={breadcrumbs}>
      <div className="space-y-8">
        {/* Customer header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-background-muted text-text font-semibold text-2xl">
              {customer.logoInitials}
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-text mb-1">
                {customer.name}
              </h1>
              <div className="flex items-center gap-4 text-sm text-text-muted">
                <div className="flex items-center gap-1.5">
                  <Building2 className="h-4 w-4" />
                  Customer since {customer.customerSince}
                </div>
                <div className="flex items-center gap-1.5">
                  <FileText className="h-4 w-4" />
                  {customer.studies.length} studies
                </div>
              </div>
            </div>
          </div>

          <Button asChild>
            <Link to={`/customers/${customer.id}/studies/new`}>
              <Plus className="h-4 w-4 mr-2" />
              New Study
            </Link>
          </Button>
        </div>

        {/* Customer info card */}
        <Card>
          <CardContent className="p-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <div className="text-xs font-medium text-text-muted uppercase tracking-wide mb-1">
                  Preferences
                </div>
                <p className="text-sm text-text">{customer.preferences}</p>
              </div>
              <div>
                <div className="text-xs font-medium text-text-muted uppercase tracking-wide mb-1">
                  Notes
                </div>
                <p className="text-sm text-text">{customer.notes}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Studies tabs */}
        <Tabs defaultValue="recent">
          <TabsList>
            <TabsTrigger value="recent">Recent Studies</TabsTrigger>
            <TabsTrigger value="all">All Studies</TabsTrigger>
          </TabsList>

          <TabsContent value="recent" className="mt-6">
            {recentStudies.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2">
                {recentStudies.map((study) => (
                  <Link
                    key={study.id}
                    to={`/customers/${customer.id}/studies/${study.id}`}
                  >
                    <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between gap-2">
                          <CardTitle className="text-base line-clamp-2">
                            {study.name}
                          </CardTitle>
                          <Badge variant={statusColors[study.status]}>
                            {statusLabels[study.status]}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <p className="text-sm text-text-muted line-clamp-2">
                            {study.background}
                          </p>
                          <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-1.5 text-text-muted">
                              <Calendar className="h-3.5 w-3.5" />
                              {new Date(study.createdAt).toLocaleDateString(
                                "en-US",
                                {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                }
                              )}
                            </div>
                            <div className="flex items-center gap-1.5 text-text-muted">
                              <Beaker className="h-3.5 w-3.5" />
                              {study.products.length} products
                            </div>
                          </div>
                          {study.surveys.length > 0 && (
                            <div className="flex items-center gap-1.5 text-sm text-text-muted">
                              <FileText className="h-3.5 w-3.5" />
                              {study.surveys.length}{" "}
                              {study.surveys.length === 1 ? "survey" : "surveys"}
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <EmptyState customerId={customer.id} />
            )}
          </TabsContent>

          <TabsContent value="all" className="mt-6">
            {/* Search */}
            <div className="relative max-w-md mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
              <Input
                placeholder="Search studies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {filteredStudies.length > 0 ? (
              <Card>
                <CardContent className="p-0">
                  <div className="divide-y divide-border">
                    {filteredStudies.map((study) => (
                      <Link
                        key={study.id}
                        to={`/customers/${customer.id}/studies/${study.id}`}
                        className="flex items-center justify-between p-4 hover:bg-background-subtle transition-colors"
                      >
                        <div className="flex-1 min-w-0 mr-4">
                          <div className="flex items-center gap-3 mb-1">
                            <span className="font-medium text-text truncate">
                              {study.name}
                            </span>
                            <Badge variant={statusColors[study.status]}>
                              {statusLabels[study.status]}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-text-muted">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3.5 w-3.5" />
                              {new Date(study.createdAt).toLocaleDateString(
                                "en-US",
                                {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                }
                              )}
                            </span>
                            <span>{study.productType}</span>
                            <span>{study.products.length} products</span>
                            <span>
                              {study.surveys.length}{" "}
                              {study.surveys.length === 1 ? "survey" : "surveys"}
                            </span>
                          </div>
                        </div>
                        <ChevronRight className="h-5 w-5 text-text-muted" />
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ) : (
              <EmptyState customerId={customer.id} />
            )}
          </TabsContent>
        </Tabs>
      </div>
    </PageLayout>
  );
}

function EmptyState({ customerId }: { customerId: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background-muted mb-4">
        <FileText className="h-6 w-6 text-text-muted" />
      </div>
      <h3 className="font-medium text-text mb-1">No studies yet</h3>
      <p className="text-sm text-text-muted mb-4">
        Create your first study for this customer
      </p>
      <Button asChild>
        <Link to={`/customers/${customerId}/studies/new`}>
          <Plus className="h-4 w-4 mr-2" />
          New Study
        </Link>
      </Button>
    </div>
  );
}
