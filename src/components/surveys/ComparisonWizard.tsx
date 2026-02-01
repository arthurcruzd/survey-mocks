import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  ChevronLeft,
  ChevronRight,
  Check,
  Plus,
  Minus,
  Sparkles,
  Lightbulb,
  Beaker,
  LayoutList,
  Eye,
  Tag,
  AlertCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Product } from "@/data/mockData";

interface ComparisonWizardProps {
  referenceData: {
    name: string;
    products: Product[];
    sections: string[];
    brandReveal: boolean;
    characteristics: string[];
  };
  newData: {
    studyName: string;
    products: Product[];
    sections: string[];
    brandReveal: boolean;
    characteristics: string[];
  };
  onCharacteristicsChange: (chars: string[]) => void;
  onBrandRevealChange: (value: boolean) => void;
}

type WizardStep = "products" | "sections" | "brand-reveal" | "characteristics" | "reminders";

const steps: { id: WizardStep; label: string; icon: React.ReactNode }[] = [
  { id: "products", label: "Products", icon: <Beaker className="h-4 w-4" /> },
  { id: "sections", label: "Sections", icon: <LayoutList className="h-4 w-4" /> },
  { id: "brand-reveal", label: "Brand Reveal", icon: <Eye className="h-4 w-4" /> },
  { id: "characteristics", label: "Characteristics", icon: <Tag className="h-4 w-4" /> },
  { id: "reminders", label: "Reminders", icon: <Lightbulb className="h-4 w-4" /> },
];

export function ComparisonWizard({
  referenceData,
  newData,
  onCharacteristicsChange,
  onBrandRevealChange,
}: ComparisonWizardProps) {
  const [currentStep, setCurrentStep] = useState<WizardStep>("products");
  const [completedSteps, setCompletedSteps] = useState<WizardStep[]>([]);
  const [isAddingChar, setIsAddingChar] = useState(false);
  const [addCharValue, setAddCharValue] = useState("");

  const currentIndex = steps.findIndex((s) => s.id === currentStep);

  const goToNext = () => {
    if (!completedSteps.includes(currentStep)) {
      setCompletedSteps([...completedSteps, currentStep]);
    }
    const nextStep = steps[currentIndex + 1];
    if (nextStep) {
      setCurrentStep(nextStep.id);
    }
  };

  const goToPrev = () => {
    const prevStep = steps[currentIndex - 1];
    if (prevStep) {
      setCurrentStep(prevStep.id);
    }
  };

  const markAsGood = () => {
    goToNext();
  };

  const handleAddChar = () => {
    if (addCharValue.trim() && !newData.characteristics.includes(addCharValue.trim())) {
      onCharacteristicsChange([...newData.characteristics, addCharValue.trim()]);
      setAddCharValue("");
      setIsAddingChar(false);
    }
  };

  const handleToggleChar = (char: string, checked: boolean) => {
    if (checked) {
      if (!newData.characteristics.includes(char)) {
        onCharacteristicsChange([...newData.characteristics, char]);
      }
    } else {
      onCharacteristicsChange(newData.characteristics.filter((c) => c !== char));
    }
  };

  // Calculate diffs
  const addedSections = newData.sections.filter(
    (s) => !referenceData.sections.includes(s)
  );
  const removedSections = referenceData.sections.filter(
    (s) => !newData.sections.includes(s)
  );

  const productDiff = newData.products.length - referenceData.products.length;

  // All unique characteristics from both
  const allCharacteristics = [
    ...new Set([...referenceData.characteristics, ...newData.characteristics]),
  ];

  return (
    <div className="space-y-6">
      {/* Progress dots */}
      <div className="flex items-center justify-center gap-2">
        {steps.map((step) => {
          const isCompleted = completedSteps.includes(step.id);
          const isCurrent = currentStep === step.id;

          return (
            <button
              key={step.id}
              onClick={() => setCurrentStep(step.id)}
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-lg transition-all",
                isCurrent && "bg-primary/10",
                !isCurrent && "hover:bg-background-muted"
              )}
            >
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full transition-colors",
                  isCompleted && "bg-green-500 text-white",
                  isCurrent && !isCompleted && "bg-primary text-white",
                  !isCurrent && !isCompleted && "bg-background-muted text-text-muted"
                )}
              >
                {isCompleted ? (
                  <Check className="h-4 w-4" />
                ) : (
                  step.icon
                )}
              </div>
              <span
                className={cn(
                  "text-sm font-medium hidden sm:block",
                  isCurrent ? "text-text" : "text-text-muted"
                )}
              >
                {step.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Step content */}
      <Card className="min-h-[400px]">
        <CardContent className="p-6">
          {/* Products Step */}
          {currentStep === "products" && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-lg font-semibold text-text mb-2">
                  Products Comparison
                </h2>
                <p className="text-text-muted">
                  Review the products included in your new survey
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-text-muted">
                      Reference Survey
                    </span>
                    <Badge variant="secondary">
                      {referenceData.products.length} products
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    {referenceData.products.map((p) => (
                      <div
                        key={p.code}
                        className="p-3 bg-background-subtle rounded-lg"
                      >
                        <div className="font-medium text-text">
                          <span className="font-mono text-text-muted mr-2">
                            {p.code}
                          </span>
                          {p.name}
                        </div>
                        <div className="text-sm text-text-muted">{p.brand}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-text-muted">
                      New Survey
                    </span>
                    <Badge
                      variant={
                        productDiff === 0
                          ? "secondary"
                          : productDiff > 0
                          ? "success"
                          : "warning"
                      }
                    >
                      {newData.products.length} products
                      {productDiff !== 0 && ` (${productDiff > 0 ? "+" : ""}${productDiff})`}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    {newData.products.map((p) => (
                      <div
                        key={p.code}
                        className="p-3 bg-background-subtle rounded-lg border-l-4 border-primary"
                      >
                        <div className="font-medium text-text">
                          <span className="font-mono text-text-muted mr-2">
                            {p.code}
                          </span>
                          {p.name}
                        </div>
                        <div className="text-sm text-text-muted">{p.brand}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Sections Step */}
          {currentStep === "sections" && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-lg font-semibold text-text mb-2">
                  Sections Comparison
                </h2>
                <p className="text-text-muted">
                  Review the sections included in your new survey
                </p>
              </div>

              {(addedSections.length > 0 || removedSections.length > 0) && (
                <div className="flex justify-center gap-4">
                  {addedSections.length > 0 && (
                    <Badge variant="success" className="text-sm">
                      <Plus className="h-3 w-3 mr-1" />
                      {addedSections.length} added
                    </Badge>
                  )}
                  {removedSections.length > 0 && (
                    <Badge variant="destructive" className="text-sm">
                      <Minus className="h-3 w-3 mr-1" />
                      {removedSections.length} removed
                    </Badge>
                  )}
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <span className="text-sm font-medium text-text-muted">
                    Reference Sections
                  </span>
                  <div className="space-y-1">
                    {referenceData.sections.map((section) => (
                      <div
                        key={section}
                        className={cn(
                          "p-2 rounded text-sm",
                          !newData.sections.includes(section)
                            ? "bg-red-50 text-red-700 flex items-center gap-2"
                            : "bg-background-subtle"
                        )}
                      >
                        {!newData.sections.includes(section) && (
                          <Minus className="h-3 w-3" />
                        )}
                        {section}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-sm font-medium text-text-muted">
                    New Survey Sections
                  </span>
                  <div className="space-y-1">
                    {newData.sections.map((section, index) => (
                      <div
                        key={section}
                        className={cn(
                          "p-2 rounded text-sm flex items-center gap-2",
                          !referenceData.sections.includes(section)
                            ? "bg-green-50 text-green-700"
                            : "bg-background-subtle"
                        )}
                      >
                        <span className="text-text-muted font-mono text-xs w-5">
                          {index + 1}.
                        </span>
                        {!referenceData.sections.includes(section) && (
                          <Plus className="h-3 w-3" />
                        )}
                        {section}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Brand Reveal Step */}
          {currentStep === "brand-reveal" && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-lg font-semibold text-text mb-2">
                  Brand Reveal Setting
                </h2>
                <p className="text-text-muted">
                  Decide whether to reveal brands during the survey
                </p>
              </div>

              <div className="max-w-md mx-auto space-y-6">
                <div className="p-4 bg-background-subtle rounded-lg">
                  <div className="text-sm text-text-muted mb-1">
                    Reference Survey
                  </div>
                  <div className="font-medium text-text">
                    {referenceData.brandReveal
                      ? "Brand Reveal Enabled"
                      : "Brand Reveal Disabled"}
                  </div>
                </div>

                <div className="p-6 border-2 border-primary rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-text mb-1">
                        Enable Brand Reveal?
                      </div>
                      <p className="text-sm text-text-muted">
                        {newData.brandReveal
                          ? "Brands will be revealed to respondents"
                          : "Products will be shown without brand names"}
                      </p>
                    </div>
                    <Switch
                      checked={newData.brandReveal}
                      onCheckedChange={onBrandRevealChange}
                    />
                  </div>
                </div>

                {referenceData.brandReveal !== newData.brandReveal && (
                  <div className="flex items-center gap-2 text-amber-600">
                    <AlertCircle className="h-4 w-4" />
                    <span className="text-sm">
                      This differs from the reference survey
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Characteristics Step */}
          {currentStep === "characteristics" && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-lg font-semibold text-text mb-2 flex items-center justify-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  Characteristics to Test
                </h2>
                <p className="text-text-muted">
                  AI-inferred characteristics based on study metadata. Select which to include.
                </p>
              </div>

              <div className="max-w-lg mx-auto space-y-4">
                {allCharacteristics.map((char) => {
                  const inReference = referenceData.characteristics.includes(char);
                  const inNew = newData.characteristics.includes(char);
                  const isNew = !inReference && inNew;

                  return (
                    <label
                      key={char}
                      className={cn(
                        "flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors",
                        inNew
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-gray-300"
                      )}
                    >
                      <Checkbox
                        checked={inNew}
                        onCheckedChange={(checked) =>
                          handleToggleChar(char, checked as boolean)
                        }
                      />
                      <span className="flex-1 text-text">{char}</span>
                      {isNew && (
                        <Badge variant="success" className="text-xs">
                          New
                        </Badge>
                      )}
                      {inReference && !inNew && (
                        <Badge variant="secondary" className="text-xs">
                          From reference
                        </Badge>
                      )}
                    </label>
                  );
                })}

                {/* Add new characteristic */}
                {isAddingChar ? (
                  <div className="flex items-center gap-2">
                    <Input
                      value={addCharValue}
                      onChange={(e) => setAddCharValue(e.target.value)}
                      placeholder="New characteristic name"
                      autoFocus
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleAddChar();
                        if (e.key === "Escape") {
                          setIsAddingChar(false);
                          setAddCharValue("");
                        }
                      }}
                    />
                    <Button size="sm" onClick={handleAddChar}>
                      Add
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setIsAddingChar(false);
                        setAddCharValue("");
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                ) : (
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => setIsAddingChar(true)}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Custom Characteristic
                  </Button>
                )}
              </div>
            </div>
          )}

          {/* Reminders Step */}
          {currentStep === "reminders" && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-lg font-semibold text-text mb-2">
                  Final Reminders
                </h2>
                <p className="text-text-muted">
                  Review these suggestions before generating your draft
                </p>
              </div>

              <div className="max-w-lg mx-auto space-y-4">
                {newData.products.length >= 3 && (
                  <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                    <div className="flex gap-3">
                      <Lightbulb className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-medium text-amber-800">
                          Product Ranking
                        </div>
                        <p className="text-sm text-amber-700">
                          With {newData.products.length} products, consider adding a
                          product ranking question to capture relative preferences.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {newData.sections.includes("Brand Reveal") &&
                  !newData.brandReveal && (
                    <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                      <div className="flex gap-3">
                        <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                        <div>
                          <div className="font-medium text-amber-800">
                            Brand Reveal Mismatch
                          </div>
                          <p className="text-sm text-amber-700">
                            You have a "Brand Reveal" section but brand reveal is
                            disabled. Consider enabling it or removing the section.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                {newData.products.length === 1 && (
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex gap-3">
                      <Lightbulb className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-medium text-blue-800">
                          Single Product Study
                        </div>
                        <p className="text-sm text-blue-700">
                          With only one product, comparative questions won't be
                          applicable. The survey will focus on absolute ratings.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex gap-3">
                    <Check className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-medium text-green-800">
                        Ready to Generate
                      </div>
                      <p className="text-sm text-green-700">
                        Your survey configuration looks good. Click "Generate Draft"
                        to create your questionnaire.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={goToPrev}
          disabled={currentIndex === 0}
        >
          <ChevronLeft className="h-4 w-4 mr-2" />
          Previous
        </Button>

        {currentIndex < steps.length - 1 ? (
          <Button onClick={markAsGood}>
            Looks Good
            <ChevronRight className="h-4 w-4 ml-2" />
          </Button>
        ) : (
          <div /> // Placeholder for alignment
        )}
      </div>
    </div>
  );
}
