import React, { useState } from 'react';
import { Property } from '@/data/properties';
import { Card } from '@/components/ui/card';
import { Star, MapPin } from 'lucide-react';

interface PropertyMapProps {
  properties: Property[];
  city: string;
  onPropertyHover?: (propertyId: string | null) => void;
}

const PropertyMap: React.FC<PropertyMapProps> = ({ properties, city, onPropertyHover }) => {
  const [hoveredProperty, setHoveredProperty] = useState<string | null>(null);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  const handleMarkerClick = (property: Property) => {
    setSelectedProperty(property);
  };

  const handleMarkerHover = (propertyId: string | null) => {
    setHoveredProperty(propertyId);
    onPropertyHover?.(propertyId);
  };

  return (
    <div className="h-full relative bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 dark:from-blue-950 dark:via-green-950 dark:to-blue-900 rounded-2xl overflow-hidden shadow-lg">
      {/* Map Grid Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Map Info */}
      <div className="absolute top-6 left-6 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg z-10">
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4 text-primary" />
          <span className="font-semibold text-foreground">{properties.length} properties in {city}</span>
        </div>
      </div>
      
      {/* Property Price Markers */}
      <div className="absolute inset-0">
        {properties.map((property, index) => {
          const isHovered = hoveredProperty === property.id;
          const isSelected = selectedProperty?.id === property.id;
          
          return (
            <div
              key={property.id}
              className="absolute transition-all duration-200 cursor-pointer z-20"
              style={{
                left: `${15 + (index % 4) * 22}%`,
                top: `${15 + Math.floor(index / 4) * 20}%`,
              }}
              onMouseEnter={() => handleMarkerHover(property.id)}
              onMouseLeave={() => handleMarkerHover(null)}
              onClick={() => handleMarkerClick(property)}
            >
              {/* Price Marker */}
              <div className={`
                bg-white dark:bg-gray-900 border-2 rounded-full px-4 py-2 shadow-lg font-bold text-sm
                transform transition-all duration-200
                ${isHovered || isSelected ? 'scale-110 border-primary shadow-2xl' : 'border-gray-300 dark:border-gray-700'}
                ${isSelected ? 'bg-primary text-primary-foreground' : 'text-foreground'}
              `}>
                ${property.price}
              </div>

              {/* Property Preview Card on Hover */}
              {(isHovered || isSelected) && (
                <Card className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 p-0 shadow-2xl overflow-hidden z-30 animate-in fade-in slide-in-from-top-2 duration-200">
                  <img 
                    src={property.imageUrl} 
                    alt={property.title}
                    className="w-full h-32 object-cover"
                  />
                  <div className="p-3">
                    <h4 className="font-semibold text-sm text-foreground line-clamp-1 mb-1">
                      {property.title}
                    </h4>
                    <p className="text-xs text-muted-foreground line-clamp-1 mb-2">
                      {property.location}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs font-semibold">{property.rating}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-foreground">${property.price}</div>
                        <div className="text-xs text-muted-foreground">per night</div>
                      </div>
                    </div>
                  </div>
                </Card>
              )}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="absolute bottom-6 left-6 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg z-10">
        <div className="text-xs text-muted-foreground">
          Hover over prices to preview • Click to view details
        </div>
      </div>
    </div>
  );
};

export default PropertyMap;
