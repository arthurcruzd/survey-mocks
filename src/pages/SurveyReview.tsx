import { useState } from "react";
import { useParams, useLocation, Link, useNavigate } from "react-router-dom";
import { WizardLayout } from "@/components/layout/WizardLayout";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ComparisonDiff } from "@/components/surveys/ComparisonDiff";
import { ComparisonWizard } from "@/components/surveys/ComparisonWizard";
import { getCustomerById, getAllSurveys, type Product } from "@/data/mockData";
import { ArrowLeft, Sparkles, LayoutGrid, ListChecks } from "lucide-react";

const wizardSteps = [
  { id: "study-info", label: "Study Info" },
  { id: "add-survey", label: "Add Survey" },
  { id: "review", label: "Review" },
];

interface LocationState {
  studyName: string;
  background: string;
  objectives: string;
  productType: string;
  products: Product[];
  selectedProducts: Product[];
  selectedSections: string[];
  additionalInstructions: string;
  referenceSurveyId: string | null;
}

export function SurveyReview() {
  const { customerId } = useParams<{ customerId: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const customer = getCustomerById(customerId || "");

  // Get data from navigation state
  const surveyData = location.state as LocationState | null;

  // Find reference survey
  const allSurveys = getAllSurveys();
  const referenceSurvey = surveyData?.referenceSurveyId
    ? allSurveys.find((s) => s.id === surveyData.referenceSurveyId)
    : allSurveys[0]; // Default to first survey if none selected

  // State for editable fields
  const [characteristics, setCharacteristics] = useState<string[]>(
    inferCharacteristics(surveyData?.productType || "")
  );
  const [brandReveal, setBrandReveal] = useState(
    referenceSurvey?.brandReveal ?? true
  );
  const [viewMode, setViewMode] = useState<"diff" | "wizard">("diff");
  const [isGenerating, setIsGenerating] = useState(false);

  if (!customer) {
    return (
      <WizardLayout steps={wizardSteps} currentStep="review">
        <div className="text-center py-16">
          <h2 className="text-xl font-semibold text-text mb-2">
            Customer not found
          </h2>
          <Button asChild>
            <Link to="/">Back to Customers</Link>
          </Button>
        </div>
      </WizardLayout>
    );
  }

  const breadcrumbs = [
    { label: "Customers", href: "/" },
    { label: customer.name, href: `/customers/${customer.id}` },
    { label: surveyData?.studyName || "New Study" },
    { label: "Review" },
  ];

  const referenceData = {
    name: referenceSurvey?.name || "No Reference",
    products: referenceSurvey?.products || [],
    sections: referenceSurvey?.sections || [],
    brandReveal: referenceSurvey?.brandReveal ?? false,
    characteristics: referenceSurvey?.characteristics || [],
  };

  const newData = {
    studyName: surveyData?.studyName || "New Survey",
    products: surveyData?.selectedProducts || surveyData?.products || [],
    sections: surveyData?.selectedSections || [],
    brandReveal,
    characteristics,
  };

  const handleBack = () => {
    navigate(`/customers/${customerId}/studies/new-study/surveys/new`, {
      state: surveyData,
    });
  };

  const handleGenerateDraft = () => {
    setIsGenerating(true);
    // Simulate generation
    setTimeout(() => {
      setIsGenerating(false);
      // In a real app, this would navigate to the generated survey
      alert("Draft questionnaire generated successfully!");
    }, 2000);
  };

  return (
    <WizardLayout
      breadcrumbs={breadcrumbs}
      steps={wizardSteps}
      currentStep="review"
      maxWidth="xl"
    >
      <div className="space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold text-text mb-1">
              Review Survey Configuration
            </h1>
            <p className="text-text-muted">
              Compare your new survey with the reference and make adjustments
            </p>
          </div>

          {/* View mode toggle */}
          <Tabs
            value={viewMode}
            onValueChange={(v) => setViewMode(v as "diff" | "wizard")}
          >
            <TabsList>
              <TabsTrigger value="diff" className="gap-2">
                <LayoutGrid className="h-4 w-4" />
                Diff View
              </TabsTrigger>
              <TabsTrigger value="wizard" className="gap-2">
                <ListChecks className="h-4 w-4" />
                Step-by-Step
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Comparison views */}
        {viewMode === "diff" ? (
          <ComparisonDiff
            referenceData={referenceData}
            newData={newData}
            onCharacteristicsChange={setCharacteristics}
            onBrandRevealChange={setBrandReveal}
          />
        ) : (
          <ComparisonWizard
            referenceData={referenceData}
            newData={newData}
            onCharacteristicsChange={setCharacteristics}
            onBrandRevealChange={setBrandReveal}
          />
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <Button variant="outline" onClick={handleBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <Button
            size="lg"
            onClick={handleGenerateDraft}
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>
                <div className="h-4 w-4 mr-2 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 mr-2" />
                Generate Draft
              </>
            )}
          </Button>
        </div>
      </div>
    </WizardLayout>
  );
}

// Helper function to infer characteristics based on product type
function inferCharacteristics(productType: string): string[] {
  const characteristicsByType: Record<string, string[]> = {
    Waffles: [
      "Crunchiness",
      "Sweetness",
      "Butter flavor",
      "Texture",
      "Color",
      "Overall appearance",
    ],
    Pancakes: [
      "Fluffiness",
      "Sweetness",
      "Texture",
      "Syrup absorption",
      "Color",
      "Overall appearance",
    ],
    Cereals: [
      "Crunchiness",
      "Sweetness",
      "Flavor intensity",
      "Milk absorption",
      "Color",
      "Overall appearance",
    ],
    Cookies: [
      "Crunchiness",
      "Sweetness",
      "Chocolate flavor",
      "Texture",
      "Size",
      "Overall appearance",
    ],
    Chips: [
      "Crunchiness",
      "Saltiness",
      "Flavor intensity",
      "Greasiness",
      "Color",
      "Overall appearance",
    ],
    "Snack Bars": [
      "Chewiness",
      "Sweetness",
      "Crunchiness",
      "Flavor intensity",
      "Texture",
      "Overall appearance",
    ],
    "Frozen Meals": [
      "Flavor intensity",
      "Texture",
      "Portion size",
      "Aroma",
      "Temperature evenness",
      "Overall appearance",
    ],
    "Ice Cream": [
      "Creaminess",
      "Sweetness",
      "Flavor intensity",
      "Texture",
      "Color",
      "Overall appearance",
    ],
  };

  return (
    characteristicsByType[productType] || [
      "Overall taste",
      "Texture",
      "Appearance",
      "Aroma",
      "Flavor intensity",
    ]
  );
}
