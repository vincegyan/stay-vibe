import React from 'react';
import { Property } from '@/data/properties';

interface PropertyMapProps {
  properties: Property[];
  city: string;
}

const PropertyMap: React.FC<PropertyMapProps> = ({ properties, city }) => {
  return (
    <div className="h-full relative bg-muted/30 rounded-lg overflow-hidden">
      {/* Map Placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center">
        <div className="text-center p-8">
          <div className="text-6xl mb-4">🗺️</div>
          <h3 className="text-lg font-semibold mb-2">Interactive Map</h3>
          <p className="text-sm text-muted-foreground">
            Showing {properties.length} properties in {city}
          </p>
        </div>
      </div>
      
      {/* Property Price Markers */}
      <div className="absolute inset-0">
        {properties.map((property, index) => (
          <div
            key={property.id}
            className="absolute bg-white border border-gray-300 rounded-lg px-2 py-1 shadow-md font-semibold text-sm hover:scale-105 transition-transform cursor-pointer"
            style={{
              left: `${20 + (index % 3) * 30}%`,
              top: `${20 + Math.floor(index / 3) * 25}%`,
            }}
            title={property.title}
          >
            ${property.price}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PropertyMap;
