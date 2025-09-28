import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Property } from '@/data/properties';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface PropertyMapProps {
  properties: Property[];
  city: string;
}

const PropertyMap: React.FC<PropertyMapProps> = ({ properties, city }) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapboxToken, setMapboxToken] = useState<string>('');
  const [tokenEntered, setTokenEntered] = useState(false);

  const initializeMap = () => {
    if (!mapContainer.current || !mapboxToken) return;

    mapboxgl.accessToken = mapboxToken;
    
    // Calculate center point from properties
    const avgLng = properties.reduce((sum, prop) => sum + prop.coordinates[0], 0) / properties.length;
    const avgLat = properties.reduce((sum, prop) => sum + prop.coordinates[1], 0) / properties.length;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/light-v11',
      center: [avgLng, avgLat],
      zoom: 11,
    });

    map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

    map.current.on('load', () => {
      // Add markers for each property
      properties.forEach((property) => {
        // Create custom marker element with price
        const markerEl = document.createElement('div');
        markerEl.className = 'property-marker';
        markerEl.innerHTML = `
          <div class="bg-white border-2 border-primary rounded-full px-3 py-2 shadow-lg font-semibold text-sm hover:scale-110 transition-transform cursor-pointer">
            $${property.price}
          </div>
        `;

        // Add click handler to marker
        markerEl.addEventListener('click', () => {
          // Create popup with property info
          new mapboxgl.Popup()
            .setLngLat(property.coordinates)
            .setHTML(`
              <div class="p-3 max-w-xs">
                <img src="${property.imageUrl}" alt="${property.title}" class="w-full h-32 object-cover rounded mb-2" />
                <h3 class="font-semibold text-sm mb-1">${property.title}</h3>
                <p class="text-xs text-gray-600 mb-1">${property.location}</p>
                <div class="flex items-center justify-between">
                  <div class="flex items-center text-xs">
                    <span class="text-yellow-500">★</span>
                    <span class="ml-1">${property.rating} (${property.reviewCount})</span>
                  </div>
                  <span class="font-semibold">$${property.price}/night</span>
                </div>
              </div>
            `)
            .addTo(map.current!);
        });

        new mapboxgl.Marker(markerEl)
          .setLngLat(property.coordinates)
          .addTo(map.current!);
      });
    });
  };

  useEffect(() => {
    if (tokenEntered && mapboxToken) {
      initializeMap();
    }

    return () => {
      map.current?.remove();
    };
  }, [tokenEntered, mapboxToken, properties]);

  if (!tokenEntered) {
    return (
      <div className="flex-1 flex items-center justify-center bg-muted/30 rounded-lg">
        <div className="text-center p-8 max-w-md">
          <h3 className="text-lg font-semibold mb-4">Enter Mapbox Token</h3>
          <p className="text-sm text-muted-foreground mb-4">
            To display the map, please enter your Mapbox public token. 
            You can get one at <a href="https://mapbox.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">mapbox.com</a>
          </p>
          <div className="space-y-3">
            <Input
              type="text"
              placeholder="pk.eyJ1IjoieW91ci11c2VybmFtZSIsImEiOiJjbG..."
              value={mapboxToken}
              onChange={(e) => setMapboxToken(e.target.value)}
              className="font-mono text-xs"
            />
            <Button 
              onClick={() => setTokenEntered(true)}
              disabled={!mapboxToken}
              className="w-full"
            >
              Load Map
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 relative">
      <div ref={mapContainer} className="absolute inset-0 rounded-lg overflow-hidden" />
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-sm">
        <p className="text-sm font-medium">
          {properties.length} {properties.length === 1 ? 'property' : 'properties'} in {city}
        </p>
        <p className="text-xs text-muted-foreground">Prices include all fees</p>
      </div>
    </div>
  );
};

export default PropertyMap;