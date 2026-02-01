import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Trash2, GripVertical } from "lucide-react";
import type { Product } from "@/data/mockData";

interface ProductsTableProps {
  products: Product[];
  onChange: (products: Product[]) => void;
}

export function ProductsTable({ products, onChange }: ProductsTableProps) {
  const addProduct = () => {
    onChange([
      ...products,
      { code: "", name: "", brand: "" },
    ]);
  };

  const removeProduct = (index: number) => {
    onChange(products.filter((_, i) => i !== index));
  };

  const updateProduct = (index: number, field: keyof Product, value: string) => {
    const updated = [...products];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Products</CardTitle>
          <Button variant="outline" size="sm" onClick={addProduct}>
            <Plus className="h-4 w-4 mr-1" />
            Add Product
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {products.length === 0 ? (
          <div className="text-center py-8 text-text-muted">
            <p className="mb-2">No products added yet</p>
            <Button variant="outline" size="sm" onClick={addProduct}>
              <Plus className="h-4 w-4 mr-1" />
              Add First Product
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {/* Header */}
            <div className="grid grid-cols-[24px_100px_1fr_1fr_40px] gap-3 text-xs font-medium text-text-muted uppercase tracking-wide px-1">
              <div></div>
              <div>Code</div>
              <div>Name</div>
              <div>Brand</div>
              <div></div>
            </div>

            {/* Rows */}
            {products.map((product, index) => (
              <div
                key={index}
                className="grid grid-cols-[24px_100px_1fr_1fr_40px] gap-3 items-center group"
              >
                <div className="text-text-muted cursor-grab opacity-0 group-hover:opacity-100 transition-opacity">
                  <GripVertical className="h-4 w-4" />
                </div>
                <Input
                  placeholder="905"
                  value={product.code}
                  onChange={(e) => updateProduct(index, "code", e.target.value)}
                  maxLength={3}
                  className="font-mono"
                />
                <Input
                  placeholder="Product name"
                  value={product.name}
                  onChange={(e) => updateProduct(index, "name", e.target.value)}
                />
                <Input
                  placeholder="Brand"
                  value={product.brand}
                  onChange={(e) => updateProduct(index, "brand", e.target.value)}
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-text-muted hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => removeProduct(index)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
