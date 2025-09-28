import { Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useState } from "react";
import { Link } from "react-router-dom";

interface PropertyCardProps {
  id: string;
  title: string;
  location: string;
  rating: number;
  reviewCount: number;
  price: number;
  imageUrl: string;
  isNew?: boolean;
}

const PropertyCard = ({ 
  id,
  title, 
  location, 
  rating, 
  reviewCount, 
  price, 
  imageUrl, 
  isNew = false 
}: PropertyCardProps) => {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <Link to={`/property/${id}`} className="block">
      <Card className="group cursor-pointer border-0 shadow-none hover:scale-[1.02] transition-transform duration-200">
        <div className="relative overflow-hidden rounded-xl">
          <img 
            src={imageUrl} 
            alt={title}
            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* Favorite Button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-3 right-3 bg-black/20 hover:bg-black/40 text-white rounded-full h-8 w-8 backdrop-blur-sm"
            onClick={(e) => {
              e.stopPropagation();
              setIsFavorite(!isFavorite);
            }}
          >
            <Heart 
              className={`h-4 w-4 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-white'}`}
            />
          </Button>

          {/* New Badge */}
          {isNew && (
            <div className="absolute top-3 left-3 bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-medium">
              New
            </div>
          )}
        </div>

        <div className="p-3">
          <div className="flex items-start justify-between mb-1">
            <h3 className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors truncate">
              {title}
            </h3>
            <div className="flex items-center gap-1 flex-shrink-0 ml-2">
              <Star className="h-3 w-3 fill-current text-foreground" />
              <span className="text-sm font-medium text-foreground">{rating}</span>
              {reviewCount > 0 && (
                <span className="text-sm text-muted-foreground">({reviewCount})</span>
              )}
            </div>
          </div>
          
          <p className="text-sm text-muted-foreground mb-2 truncate">{location}</p>
          
          <div className="flex items-center justify-between">
            <div className="text-sm">
              <span className="font-semibold text-foreground">${price}</span>
              <span className="text-muted-foreground"> night</span>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default PropertyCard;