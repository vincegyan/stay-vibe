import { Home, Mountain, Waves, TreePine, Building2, Palette, Coffee, Car } from "lucide-react";
import { Button } from "@/components/ui/button";

const categories = [
  { icon: Home, label: "Iconic cities", active: false },
  { icon: Waves, label: "Beachfront", active: false },
  { icon: Mountain, label: "Amazing views", active: true },
  { icon: TreePine, label: "Cabins", active: false },
  { icon: Building2, label: "Luxury", active: false },
  { icon: Palette, label: "Design", active: false },
  { icon: Coffee, label: "Breakfast", active: false },
  { icon: Car, label: "Unique stays", active: false },
];

const Categories = () => {
  return (
    <div className="border-b border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center gap-6 overflow-x-auto scrollbar-hide">
          {categories.map((category) => (
            <Button
              key={category.label}
              variant="ghost"
              className={`flex-shrink-0 flex flex-col items-center gap-2 p-3 h-auto rounded-lg transition-colors ${
                category.active 
                  ? "text-foreground border-b-2 border-primary bg-accent/5" 
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              }`}
            >
              <category.icon className="h-6 w-6" />
              <span className="text-sm font-medium whitespace-nowrap">{category.label}</span>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;