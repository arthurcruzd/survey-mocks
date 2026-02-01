import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { WizardLayout } from "@/components/layout/WizardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProductsTable } from "@/components/studies/ProductsTable";
import { ReferenceSurveySelector } from "@/components/studies/ReferenceSurveySelector";
import { getCustomerById, productTypes, type Product } from "@/data/mockData";
import { ArrowRight } from "lucide-react";

const wizardSteps = [
  { id: "study-info", label: "Study Info" },
  { id: "add-survey", label: "Add Survey" },
  { id: "review", label: "Review" },
];

export function NewStudy() {
  const { customerId } = useParams<{ customerId: string }>();
  const navigate = useNavigate();
  const customer = getCustomerById(customerId || "");

  const [studyName, setStudyName] = useState("");
  const [background, setBackground] = useState("");
  const [objectives, setObjectives] = useState("");
  const [productType, setProductType] = useState("");
  const [products, setProducts] = useState<Product[]>([
    { code: "", name: "", brand: "" },
  ]);
  const [referenceSurveyId, setReferenceSurveyId] = useState<string | null>(null);

  if (!customer) {
    return (
      <WizardLayout steps={wizardSteps} currentStep="study-info">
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
    { label: "New Study" },
  ];

  const isFormValid =
    studyName.trim() &&
    background.trim() &&
    objectives.trim() &&
    productType &&
    products.some((p) => p.code && p.name);

  const handleContinue = () => {
    // In a real app, we'd save the study and navigate to add survey
    // For the mock, we'll navigate with a mock study ID
    navigate(`/customers/${customerId}/studies/new-study/surveys/new`, {
      state: {
        studyName,
        background,
        objectives,
        productType,
        products: products.filter((p) => p.code && p.name),
        referenceSurveyId,
      },
    });
  };

  return (
    <WizardLayout
      breadcrumbs={breadcrumbs}
      steps={wizardSteps}
      currentStep="study-info"
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        {/* Main form */}
        <div className="space-y-6">
          <div>
            <h1 className="text-xl font-semibold text-text mb-1">
              Create New Study
            </h1>
            <p className="text-text-muted">
              Enter the study details and select products to test
            </p>
          </div>

          {/* Study name */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-text">Study Name</label>
            <Input
              placeholder="e.g., Buttermilk Waffles Competitive 2025"
              value={studyName}
              onChange={(e) => setStudyName(e.target.value)}
            />
          </div>

          {/* Background & Objectives */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-text">Background</label>
              <Textarea
                placeholder="Brief context about why this study is being conducted..."
                value={background}
                onChange={(e) => setBackground(e.target.value)}
                className="min-h-[120px]"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-text">Objectives</label>
              <Textarea
                placeholder="What are the key research questions to answer..."
                value={objectives}
                onChange={(e) => setObjectives(e.target.value)}
                className="min-h-[120px]"
              />
            </div>
          </div>

          {/* Product Type */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-text">
              Type of Product
            </label>
            <Select value={productType} onValueChange={setProductType}>
              <SelectTrigger className="w-full max-w-xs">
                <SelectValue placeholder="Select product type" />
              </SelectTrigger>
              <SelectContent>
                {productTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Products */}
          <ProductsTable products={products} onChange={setProducts} />

          {/* Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-border">
            <Button variant="outline" asChild>
              <Link to={`/customers/${customerId}`}>Cancel</Link>
            </Button>
            <Button onClick={handleContinue} disabled={!isFormValid}>
              Save & Continue
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </div>

        {/* Sidebar - Reference Survey */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <ReferenceSurveySelector
            customerId={customerId || ""}
            selectedSurveyId={referenceSurveyId}
            onSelect={setReferenceSurveyId}
          />
        </div>
      </div>
    </WizardLayout>
  );
}
