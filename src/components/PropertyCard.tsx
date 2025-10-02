import { Heart, Star, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
  isPopular?: boolean;
  isVerified?: boolean;
}

const PropertyCard = ({ 
  id,
  title, 
  location, 
  rating, 
  reviewCount, 
  price, 
  imageUrl, 
  isNew = false,
  isPopular = false,
  isVerified = false
}: PropertyCardProps) => {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <Link to={`/property/${id}`} className="block">
      <Card className="group cursor-pointer overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border/50">
        <div className="relative overflow-hidden">
          <img 
            src={imageUrl} 
            alt={title}
            className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500"
          />
          
          {/* Favorite Button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 bg-white/90 hover:bg-white text-foreground rounded-full h-9 w-9 shadow-md"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsFavorite(!isFavorite);
            }}
          >
            <Heart 
              className={`h-4 w-4 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`}
            />
          </Button>

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {isNew && (
              <Badge className="bg-primary text-primary-foreground shadow-md">
                New
              </Badge>
            )}
            {isPopular && (
              <Badge className="bg-orange-500 text-white shadow-md">
                Popular
              </Badge>
            )}
            {isVerified && (
              <Badge className="bg-blue-600 text-white shadow-md flex items-center gap-1">
                <Shield className="h-3 w-3" />
                Verified
              </Badge>
            )}
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-foreground text-lg group-hover:text-primary transition-colors line-clamp-1">
              {title}
            </h3>
          </div>
          
          <p className="text-sm text-muted-foreground mb-3 line-clamp-1">{location}</p>
          
          <div className="flex items-center justify-between pt-3 border-t border-border">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-semibold text-foreground">{rating}</span>
              {reviewCount > 0 && (
                <span className="text-sm text-muted-foreground">({reviewCount} reviews)</span>
              )}
            </div>
            <div className="text-right">
              <div className="text-xl font-bold text-foreground">${price}</div>
              <div className="text-xs text-muted-foreground">per night</div>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default PropertyCard;