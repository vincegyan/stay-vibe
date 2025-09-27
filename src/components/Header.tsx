import { Search, Menu, User, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <h1 className="text-2xl font-bold bg-gradient-coral bg-clip-text text-transparent">
            Airbnb
          </h1>
        </div>

        {/* Search Bar - Desktop */}
        <div className="hidden md:flex items-center bg-card border border-border rounded-full shadow-md hover:shadow-lg transition-shadow">
          <div className="px-4 py-2 border-r border-border">
            <div className="text-sm font-medium text-foreground">Where</div>
            <div className="text-sm text-muted-foreground">Search destinations</div>
          </div>
          <div className="px-4 py-2 border-r border-border">
            <div className="text-sm font-medium text-foreground">Check in</div>
            <div className="text-sm text-muted-foreground">Add dates</div>
          </div>
          <div className="px-4 py-2 border-r border-border">
            <div className="text-sm font-medium text-foreground">Check out</div>
            <div className="text-sm text-muted-foreground">Add dates</div>
          </div>
          <div className="px-4 py-2 pr-2">
            <div className="text-sm font-medium text-foreground">Who</div>
            <div className="text-sm text-muted-foreground">Add guests</div>
          </div>
          <Button size="sm" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 m-1">
            <Search className="h-4 w-4" />
          </Button>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="hidden md:flex">
            Airbnb your home
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Globe className="h-4 w-4" />
          </Button>
          <Button variant="outline" className="rounded-full p-1 h-auto border-border">
            <div className="flex items-center gap-2">
              <Menu className="h-4 w-4 ml-2" />
              <div className="bg-gray-500 text-white rounded-full p-1">
                <User className="h-4 w-4" />
              </div>
            </div>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;