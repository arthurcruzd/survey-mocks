import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  ChevronDown,
  Plus,
  Minus,
  Edit2,
  Check,
  X,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Product } from "@/data/mockData";

interface ComparisonDiffProps {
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

export function ComparisonDiff({
  referenceData,
  newData,
  onCharacteristicsChange,
  onBrandRevealChange,
}: ComparisonDiffProps) {
  const [openSections, setOpenSections] = useState<string[]>([
    "products",
    "sections",
    "characteristics",
  ]);
  const [editingChar, setEditingChar] = useState<number | null>(null);
  const [newCharValue, setNewCharValue] = useState("");
  const [isAddingChar, setIsAddingChar] = useState(false);
  const [addCharValue, setAddCharValue] = useState("");

  const toggleSection = (section: string) => {
    setOpenSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section]
    );
  };

  // Find differences
  const addedSections = newData.sections.filter(
    (s) => !referenceData.sections.includes(s)
  );
  const removedSections = referenceData.sections.filter(
    (s) => !newData.sections.includes(s)
  );
  const addedChars = newData.characteristics.filter(
    (c) => !referenceData.characteristics.includes(c)
  );
  const removedChars = referenceData.characteristics.filter(
    (c) => !newData.characteristics.includes(c)
  );

  const productDiff =
    newData.products.length - referenceData.products.length;

  const handleSaveChar = (index: number) => {
    if (newCharValue.trim()) {
      const updated = [...newData.characteristics];
      updated[index] = newCharValue.trim();
      onCharacteristicsChange(updated);
    }
    setEditingChar(null);
    setNewCharValue("");
  };

  const handleRemoveChar = (char: string) => {
    onCharacteristicsChange(newData.characteristics.filter((c) => c !== char));
  };

  const handleAddChar = () => {
    if (addCharValue.trim() && !newData.characteristics.includes(addCharValue.trim())) {
      onCharacteristicsChange([...newData.characteristics, addCharValue.trim()]);
      setAddCharValue("");
      setIsAddingChar(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Header comparison */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-xs font-medium text-text-muted uppercase tracking-wide mb-1">
                Reference Survey
              </div>
              <div className="font-medium text-text">{referenceData.name}</div>
            </div>
            <div>
              <div className="text-xs font-medium text-text-muted uppercase tracking-wide mb-1">
                New Survey
              </div>
              <div className="font-medium text-text">{newData.studyName}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Products comparison */}
      <Collapsible
        open={openSections.includes("products")}
        onOpenChange={() => toggleSection("products")}
      >
        <Card>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-background-subtle transition-colors">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  Products
                  {productDiff !== 0 && (
                    <Badge variant={productDiff > 0 ? "success" : "warning"}>
                      {productDiff > 0 ? "+" : ""}
                      {productDiff}
                    </Badge>
                  )}
                </CardTitle>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 text-text-muted transition-transform",
                    openSections.includes("products") && "rotate-180"
                  )}
                />
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="pt-0">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-text-muted mb-2">
                    {referenceData.products.length} products
                  </div>
                  <div className="space-y-1">
                    {referenceData.products.map((p) => (
                      <div
                        key={p.code}
                        className="text-sm py-1 px-2 bg-background-subtle rounded"
                      >
                        <span className="font-mono text-text-muted">
                          {p.code}
                        </span>{" "}
                        {p.name}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-text-muted mb-2">
                    {newData.products.length} products
                  </div>
                  <div className="space-y-1">
                    {newData.products.map((p) => (
                      <div
                        key={p.code}
                        className="text-sm py-1 px-2 bg-background-subtle rounded"
                      >
                        <span className="font-mono text-text-muted">
                          {p.code}
                        </span>{" "}
                        {p.name}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Sections comparison */}
      <Collapsible
        open={openSections.includes("sections")}
        onOpenChange={() => toggleSection("sections")}
      >
        <Card>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-background-subtle transition-colors">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  Sections
                  {(addedSections.length > 0 || removedSections.length > 0) && (
                    <div className="flex gap-1">
                      {addedSections.length > 0 && (
                        <Badge variant="success">+{addedSections.length}</Badge>
                      )}
                      {removedSections.length > 0 && (
                        <Badge variant="destructive">
                          -{removedSections.length}
                        </Badge>
                      )}
                    </div>
                  )}
                </CardTitle>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 text-text-muted transition-transform",
                    openSections.includes("sections") && "rotate-180"
                  )}
                />
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="pt-0">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  {referenceData.sections.map((section) => (
                    <div
                      key={section}
                      className={cn(
                        "text-sm py-1 px-2 rounded flex items-center gap-2",
                        !newData.sections.includes(section)
                          ? "bg-red-50 text-red-700"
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
                <div className="space-y-1">
                  {newData.sections.map((section) => (
                    <div
                      key={section}
                      className={cn(
                        "text-sm py-1 px-2 rounded flex items-center gap-2",
                        !referenceData.sections.includes(section)
                          ? "bg-green-50 text-green-700"
                          : "bg-background-subtle"
                      )}
                    >
                      {!referenceData.sections.includes(section) && (
                        <Plus className="h-3 w-3" />
                      )}
                      {section}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Brand Reveal */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-text">Brand Reveal</div>
              <div className="text-sm text-text-muted">
                Reference: {referenceData.brandReveal ? "Yes" : "No"}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-text-muted">
                {newData.brandReveal ? "Yes" : "No"}
              </span>
              <Switch
                checked={newData.brandReveal}
                onCheckedChange={onBrandRevealChange}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Characteristics comparison */}
      <Collapsible
        open={openSections.includes("characteristics")}
        onOpenChange={() => toggleSection("characteristics")}
      >
        <Card>
          <CollapsibleTrigger asChild>
            <CardHeader className="cursor-pointer hover:bg-background-subtle transition-colors">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  Characteristics (AI-Inferred)
                  {(addedChars.length > 0 || removedChars.length > 0) && (
                    <div className="flex gap-1">
                      {addedChars.length > 0 && (
                        <Badge variant="success">+{addedChars.length}</Badge>
                      )}
                      {removedChars.length > 0 && (
                        <Badge variant="destructive">
                          -{removedChars.length}
                        </Badge>
                      )}
                    </div>
                  )}
                </CardTitle>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 text-text-muted transition-transform",
                    openSections.includes("characteristics") && "rotate-180"
                  )}
                />
              </div>
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="pt-0 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {/* Reference characteristics */}
                <div>
                  <div className="text-xs font-medium text-text-muted uppercase tracking-wide mb-2">
                    From Reference
                  </div>
                  <div className="space-y-1">
                    {referenceData.characteristics.map((char) => (
                      <div
                        key={char}
                        className={cn(
                          "text-sm py-1.5 px-2 rounded flex items-center gap-2",
                          !newData.characteristics.includes(char)
                            ? "bg-red-50 text-red-700"
                            : "bg-background-subtle"
                        )}
                      >
                        {!newData.characteristics.includes(char) && (
                          <Minus className="h-3 w-3" />
                        )}
                        {char}
                      </div>
                    ))}
                  </div>
                </div>

                {/* New characteristics */}
                <div>
                  <div className="text-xs font-medium text-text-muted uppercase tracking-wide mb-2">
                    For New Survey (click to edit)
                  </div>
                  <div className="space-y-1">
                    {newData.characteristics.map((char, index) => (
                      <div
                        key={`${char}-${index}`}
                        className={cn(
                          "text-sm py-1.5 px-2 rounded flex items-center gap-2 group",
                          !referenceData.characteristics.includes(char)
                            ? "bg-green-50 text-green-700"
                            : "bg-background-subtle"
                        )}
                      >
                        {editingChar === index ? (
                          <div className="flex items-center gap-1 flex-1">
                            <Input
                              value={newCharValue}
                              onChange={(e) => setNewCharValue(e.target.value)}
                              className="h-7 text-sm"
                              autoFocus
                              onKeyDown={(e) => {
                                if (e.key === "Enter") handleSaveChar(index);
                                if (e.key === "Escape") {
                                  setEditingChar(null);
                                  setNewCharValue("");
                                }
                              }}
                            />
                            <Button
                              size="icon"
                              variant="ghost"
                              className="h-6 w-6"
                              onClick={() => handleSaveChar(index)}
                            >
                              <Check className="h-3 w-3" />
                            </Button>
                            <Button
                              size="icon"
                              variant="ghost"
                              className="h-6 w-6"
                              onClick={() => {
                                setEditingChar(null);
                                setNewCharValue("");
                              }}
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        ) : (
                          <>
                            {!referenceData.characteristics.includes(char) && (
                              <Plus className="h-3 w-3" />
                            )}
                            <span className="flex-1">{char}</span>
                            <div className="opacity-0 group-hover:opacity-100 flex gap-1">
                              <Button
                                size="icon"
                                variant="ghost"
                                className="h-6 w-6"
                                onClick={() => {
                                  setEditingChar(index);
                                  setNewCharValue(char);
                                }}
                              >
                                <Edit2 className="h-3 w-3" />
                              </Button>
                              <Button
                                size="icon"
                                variant="ghost"
                                className="h-6 w-6 hover:text-red-500"
                                onClick={() => handleRemoveChar(char)}
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            </div>
                          </>
                        )}
                      </div>
                    ))}

                    {/* Add new characteristic */}
                    {isAddingChar ? (
                      <div className="flex items-center gap-1">
                        <Input
                          value={addCharValue}
                          onChange={(e) => setAddCharValue(e.target.value)}
                          placeholder="New characteristic"
                          className="h-7 text-sm"
                          autoFocus
                          onKeyDown={(e) => {
                            if (e.key === "Enter") handleAddChar();
                            if (e.key === "Escape") {
                              setIsAddingChar(false);
                              setAddCharValue("");
                            }
                          }}
                        />
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-6 w-6"
                          onClick={handleAddChar}
                        >
                          <Check className="h-3 w-3" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-6 w-6"
                          onClick={() => {
                            setIsAddingChar(false);
                            setAddCharValue("");
                          }}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    ) : (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full justify-start text-text-muted"
                        onClick={() => setIsAddingChar(true)}
                      >
                        <Plus className="h-3 w-3 mr-1" />
                        Add characteristic
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Reminders */}
      {newData.products.length >= 3 && (
        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="p-4">
            <div className="flex gap-3">
              <Lightbulb className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <div className="font-medium text-amber-800">Reminder</div>
                <p className="text-sm text-amber-700">
                  Surveys with 3 or more products typically include a product
                  ranking question. Consider adding one if not already included.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
