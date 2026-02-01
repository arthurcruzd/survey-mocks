import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { defaultSections } from "@/data/mockData";
import { Plus, GripVertical, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionSelectorProps {
  selectedSections: string[];
  onChange: (sections: string[]) => void;
}

export function SectionSelector({
  selectedSections,
  onChange,
}: SectionSelectorProps) {
  const [customSections, setCustomSections] = useState<string[]>([]);
  const [newSectionName, setNewSectionName] = useState("");
  const [isAddingCustom, setIsAddingCustom] = useState(false);

  const allAvailableSections = [...defaultSections, ...customSections];

  const toggleSection = (section: string) => {
    if (selectedSections.includes(section)) {
      onChange(selectedSections.filter((s) => s !== section));
    } else {
      onChange([...selectedSections, section]);
    }
  };

  const addCustomSection = () => {
    if (newSectionName.trim() && !allAvailableSections.includes(newSectionName.trim())) {
      const name = newSectionName.trim();
      setCustomSections([...customSections, name]);
      onChange([...selectedSections, name]);
      setNewSectionName("");
      setIsAddingCustom(false);
    }
  };

  const removeCustomSection = (section: string) => {
    setCustomSections(customSections.filter((s) => s !== section));
    onChange(selectedSections.filter((s) => s !== section));
  };

  const moveSection = (fromIndex: number, toIndex: number) => {
    const updated = [...selectedSections];
    const [removed] = updated.splice(fromIndex, 1);
    updated.splice(toIndex, 0, removed);
    onChange(updated);
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base">Survey Sections</CardTitle>
            <p className="text-sm text-text-muted mt-1">
              Select and reorder the sections for this survey
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsAddingCustom(true)}
          >
            <Plus className="h-4 w-4 mr-1" />
            Custom Section
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Default sections */}
        <div className="space-y-2">
          <div className="text-xs font-medium text-text-muted uppercase tracking-wide">
            Standard Sections
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {defaultSections.map((section) => (
              <label
                key={section}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors",
                  selectedSections.includes(section)
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-gray-300"
                )}
              >
                <Checkbox
                  checked={selectedSections.includes(section)}
                  onCheckedChange={() => toggleSection(section)}
                />
                <span className="text-sm text-text">{section}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Custom sections */}
        {customSections.length > 0 && (
          <div className="space-y-2">
            <div className="text-xs font-medium text-text-muted uppercase tracking-wide">
              Custom Sections
            </div>
            <div className="space-y-2">
              {customSections.map((section) => (
                <div
                  key={section}
                  className={cn(
                    "flex items-center gap-3 p-3 rounded-lg border transition-colors",
                    selectedSections.includes(section)
                      ? "border-primary bg-primary/5"
                      : "border-border"
                  )}
                >
                  <Checkbox
                    checked={selectedSections.includes(section)}
                    onCheckedChange={() => toggleSection(section)}
                  />
                  <span className="text-sm text-text flex-1">{section}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 text-text-muted hover:text-red-500"
                    onClick={() => removeCustomSection(section)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Add custom section form */}
        {isAddingCustom && (
          <div className="flex items-center gap-2">
            <Input
              placeholder="Section name"
              value={newSectionName}
              onChange={(e) => setNewSectionName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") addCustomSection();
                if (e.key === "Escape") setIsAddingCustom(false);
              }}
              autoFocus
            />
            <Button size="sm" onClick={addCustomSection}>
              Add
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setIsAddingCustom(false);
                setNewSectionName("");
              }}
            >
              Cancel
            </Button>
          </div>
        )}

        {/* Selected sections order */}
        {selectedSections.length > 0 && (
          <div className="space-y-2 pt-4 border-t border-border">
            <div className="text-xs font-medium text-text-muted uppercase tracking-wide">
              Section Order (drag to reorder)
            </div>
            <div className="space-y-1">
              {selectedSections.map((section, index) => (
                <div
                  key={section}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData("text/plain", index.toString());
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    const fromIndex = parseInt(
                      e.dataTransfer.getData("text/plain")
                    );
                    moveSection(fromIndex, index);
                  }}
                  className="flex items-center gap-2 p-2 bg-background-subtle rounded-lg cursor-grab active:cursor-grabbing group"
                >
                  <GripVertical className="h-4 w-4 text-text-muted" />
                  <span className="text-sm font-medium text-text-muted w-6">
                    {index + 1}.
                  </span>
                  <span className="text-sm text-text">{section}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
