import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { CustomerCard } from "@/components/customers/CustomerCard";
import { Input } from "@/components/ui/input";
import { customers } from "@/data/mockData";
import { Search, Users } from "lucide-react";

export function CustomerList() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCustomers = customers.filter((customer) => {
    const query = searchQuery.toLowerCase();
    return (
      customer.name.toLowerCase().includes(query) ||
      customer.preferences.toLowerCase().includes(query) ||
      customer.studies.some((study) =>
        study.name.toLowerCase().includes(query)
      )
    );
  });

  return (
    <PageLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold text-text">Customers</h1>
          <p className="text-text-muted">
            Select a customer to view their studies or create a new one
          </p>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
          <Input
            placeholder="Search customers or studies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Customer grid */}
        {filteredCustomers.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {filteredCustomers.map((customer) => (
              <CustomerCard key={customer.id} customer={customer} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background-muted mb-4">
              <Users className="h-6 w-6 text-text-muted" />
            </div>
            <h3 className="font-medium text-text mb-1">No customers found</h3>
            <p className="text-sm text-text-muted">
              Try adjusting your search query
            </p>
          </div>
        )}
      </div>
    </PageLayout>
  );
}
