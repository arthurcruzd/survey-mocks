import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  getSurveysByCustomer,
  getAllSurveys,
  type Survey,
} from "@/data/mockData";
import { Search, Calendar, FileText, Check, Beaker } from "lucide-react";
import { cn } from "@/lib/utils";

interface ReferenceSurveySelectorProps {
  customerId: string;
  selectedSurveyId: string | null;
  onSelect: (surveyId: string | null) => void;
}

export function ReferenceSurveySelector({
  customerId,
  selectedSurveyId,
  onSelect,
}: ReferenceSurveySelectorProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("same-client");

  const customerSurveys = getSurveysByCustomer(customerId);
  const allSurveys = getAllSurveys();

  const filteredCustomerSurveys = customerSurveys.filter(
    (survey) =>
      survey.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      survey.studyName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredAllSurveys = allSurveys.filter(
    (survey) =>
      survey.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      survey.studyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      survey.customerName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedSurvey = allSurveys.find((s) => s.id === selectedSurveyId);

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Reference Survey</CardTitle>
        <p className="text-sm text-text-muted">
          Select a previous survey to use as a template
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
          <Input
            placeholder="Search surveys..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full">
            <TabsTrigger value="same-client" className="flex-1">
              Same Client
            </TabsTrigger>
            <TabsTrigger value="all-clients" className="flex-1">
              All Clients
            </TabsTrigger>
          </TabsList>

          <TabsContent value="same-client" className="mt-4">
            {filteredCustomerSurveys.length > 0 ? (
              <div className="space-y-2 max-h-[300px] overflow-y-auto">
                {filteredCustomerSurveys.map((survey) => (
                  <SurveyOption
                    key={survey.id}
                    survey={survey}
                    studyName={survey.studyName}
                    isSelected={selectedSurveyId === survey.id}
                    onClick={() =>
                      onSelect(selectedSurveyId === survey.id ? null : survey.id)
                    }
                  />
                ))}
              </div>
            ) : (
              <EmptyState message="No surveys found for this client" />
            )}
          </TabsContent>

          <TabsContent value="all-clients" className="mt-4">
            {filteredAllSurveys.length > 0 ? (
              <div className="space-y-2 max-h-[300px] overflow-y-auto">
                {filteredAllSurveys.map((survey) => (
                  <SurveyOption
                    key={survey.id}
                    survey={survey}
                    studyName={survey.studyName}
                    customerName={survey.customerName}
                    isSelected={selectedSurveyId === survey.id}
                    onClick={() =>
                      onSelect(selectedSurveyId === survey.id ? null : survey.id)
                    }
                  />
                ))}
              </div>
            ) : (
              <EmptyState message="No surveys found" />
            )}
          </TabsContent>
        </Tabs>

        {/* Selected survey preview */}
        {selectedSurvey && (
          <div className="border-t border-border pt-4">
            <div className="text-xs font-medium text-text-muted uppercase tracking-wide mb-2">
              Selected Reference
            </div>
            <div className="bg-background-subtle rounded-lg p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-medium text-text">{selectedSurvey.name}</span>
                <Badge variant="secondary">{selectedSurvey.customerName}</Badge>
              </div>
              <div className="text-sm text-text-muted">
                {selectedSurvey.studyName}
              </div>
              <div className="flex flex-wrap gap-1">
                {selectedSurvey.sections.map((section) => (
                  <Badge key={section} variant="outline" className="text-xs">
                    {section}
                  </Badge>
                ))}
              </div>
              <div className="flex items-center gap-4 text-xs text-text-muted">
                <span className="flex items-center gap-1">
                  <Beaker className="h-3 w-3" />
                  {selectedSurvey.products.length} products
                </span>
                <span>
                  Brand reveal: {selectedSurvey.brandReveal ? "Yes" : "No"}
                </span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

interface SurveyOptionProps {
  survey: Survey;
  studyName: string;
  customerName?: string;
  isSelected: boolean;
  onClick: () => void;
}

function SurveyOption({
  survey,
  studyName,
  customerName,
  isSelected,
  onClick,
}: SurveyOptionProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "p-3 rounded-lg border cursor-pointer transition-all",
        isSelected
          ? "border-primary bg-primary/5"
          : "border-border hover:border-gray-300 hover:bg-background-subtle"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-medium text-text truncate">{survey.name}</span>
            {isSelected && (
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-white shrink-0">
                <Check className="h-3 w-3" />
              </div>
            )}
          </div>
          <div className="text-sm text-text-muted truncate">
            {customerName && (
              <span className="font-medium">{customerName} · </span>
            )}
            {studyName}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3 mt-2 text-xs text-text-muted">
        <span className="flex items-center gap-1">
          <Calendar className="h-3 w-3" />
          {new Date(survey.createdAt).toLocaleDateString("en-US", {
            month: "short",
            year: "numeric",
          })}
        </span>
        <span className="flex items-center gap-1">
          <FileText className="h-3 w-3" />
          {survey.sections.length} sections
        </span>
        <span className="flex items-center gap-1">
          <Beaker className="h-3 w-3" />
          {survey.products.length} products
        </span>
      </div>
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="text-center py-8 text-text-muted">
      <FileText className="h-8 w-8 mx-auto mb-2 opacity-50" />
      <p>{message}</p>
    </div>
  );
}
