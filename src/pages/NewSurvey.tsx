import { useState } from "react";
import { useParams, useNavigate, useLocation, Link } from "react-router-dom";
import { WizardLayout } from "@/components/layout/WizardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { SectionSelector } from "@/components/surveys/SectionSelector";
import { getCustomerById, type Product } from "@/data/mockData";
import { ArrowRight, ArrowLeft, ChevronDown, Beaker } from "lucide-react";
import { cn } from "@/lib/utils";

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
  referenceSurveyId: string | null;
}

export function NewSurvey() {
  const { customerId } = useParams<{ customerId: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const customer = getCustomerById(customerId || "");

  // Get study info from navigation state (from previous step)
  const studyInfo = location.state as LocationState | null;

  // Default products from study info or mock data
  const availableProducts: Product[] = studyInfo?.products || [
    { code: "905", name: "Kellanova Buttermilk", brand: "Eggo" },
    { code: "412", name: "Competitor A Original", brand: "Aunt Jemima" },
    { code: "738", name: "Competitor B Homestyle", brand: "Krusteaz" },
  ];

  const [selectedProducts, setSelectedProducts] = useState<string[]>(
    availableProducts.map((p) => p.code)
  );
  const [selectedSections, setSelectedSections] = useState<string[]>([
    "Pre-Trial",
    "Product Trial",
    "Demographics",
  ]);
  const [additionalInstructions, setAdditionalInstructions] = useState("");
  const [isInstructionsOpen, setIsInstructionsOpen] = useState(false);

  if (!customer) {
    return (
      <WizardLayout steps={wizardSteps} currentStep="add-survey">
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
    { label: studyInfo?.studyName || "New Study" },
    { label: "New Survey" },
  ];

  const toggleProduct = (code: string) => {
    if (selectedProducts.includes(code)) {
      setSelectedProducts(selectedProducts.filter((c) => c !== code));
    } else {
      setSelectedProducts([...selectedProducts, code]);
    }
  };

  const handleContinue = () => {
    // Navigate to review screen
    navigate(`/customers/${customerId}/studies/new-study/surveys/new/review`, {
      state: {
        ...studyInfo,
        selectedProducts: availableProducts.filter((p) =>
          selectedProducts.includes(p.code)
        ),
        selectedSections,
        additionalInstructions,
      },
    });
  };

  const handleBack = () => {
    navigate(`/customers/${customerId}/studies/new`, {
      state: studyInfo,
    });
  };

  const isFormValid = selectedProducts.length > 0 && selectedSections.length > 0;

  return (
    <WizardLayout
      breadcrumbs={breadcrumbs}
      steps={wizardSteps}
      currentStep="add-survey"
    >
      <div className="space-y-6">
        <div>
          <h1 className="text-xl font-semibold text-text mb-1">Add Survey</h1>
          <p className="text-text-muted">
            Select products to include and configure survey sections
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Product selection */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base">Products</CardTitle>
                  <p className="text-sm text-text-muted mt-1">
                    Select which products to include in this survey
                  </p>
                </div>
                <Badge variant="secondary">
                  {selectedProducts.length} of {availableProducts.length} selected
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {availableProducts.map((product) => (
                  <label
                    key={product.code}
                    className={cn(
                      "flex items-center gap-4 p-4 rounded-lg border cursor-pointer transition-colors",
                      selectedProducts.includes(product.code)
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-gray-300"
                    )}
                  >
                    <Checkbox
                      checked={selectedProducts.includes(product.code)}
                      onCheckedChange={() => toggleProduct(product.code)}
                    />
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-background-muted shrink-0">
                        <Beaker className="h-5 w-5 text-text-muted" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm text-text-muted">
                            {product.code}
                          </span>
                          <span className="font-medium text-text truncate">
                            {product.name}
                          </span>
                        </div>
                        <div className="text-sm text-text-muted">
                          {product.brand}
                        </div>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Section selection */}
          <SectionSelector
            selectedSections={selectedSections}
            onChange={setSelectedSections}
          />
        </div>

        {/* Additional Instructions */}
        <Collapsible open={isInstructionsOpen} onOpenChange={setIsInstructionsOpen}>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="w-full justify-between p-4 h-auto">
              <span className="text-sm font-medium">
                Additional Instructions (optional)
              </span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform",
                  isInstructionsOpen && "rotate-180"
                )}
              />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="px-4 pb-4">
            <Textarea
              placeholder="Add any specific instructions for the survey generation, e.g., 'only JARs', 'include ranking for 3+ products'..."
              value={additionalInstructions}
              onChange={(e) => setAdditionalInstructions(e.target.value)}
              className="min-h-[100px]"
            />
          </CollapsibleContent>
        </Collapsible>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <Button variant="outline" onClick={handleBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <Button onClick={handleContinue} disabled={!isFormValid}>
            Continue to Review
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </WizardLayout>
  );
}
