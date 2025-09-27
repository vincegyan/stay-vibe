import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <div 
      className="relative h-[500px] md:h-[600px] bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30"></div>
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 max-w-4xl">
          Find your perfect getaway
        </h2>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl">
          Discover unique places to stay around the world
        </p>
        
        {/* Mobile Search */}
        <div className="w-full max-w-md md:hidden">
          <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-full py-6">
            <Search className="mr-2 h-5 w-5" />
            Start your search
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Hero;