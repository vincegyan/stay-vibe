import React, { useEffect, useRef, useState } from 'react';
import { Property } from '@/data/properties';
import { Card } from '@/components/ui/card';
import { MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface PropertyMapProps {
  properties: Property[];
  city: string;
  onPropertyHover?: (propertyId: string | null) => void;
}

// City coordinates for initial map center
const cityCoordinates: Record<string, { lat: number; lng: number }> = {
  'New York': { lat: 40.7128, lng: -74.0060 },
  'Tokyo': { lat: 35.6762, lng: 139.6503 },
  'Colorado': { lat: 39.5501, lng: -105.7821 },
  'Paris': { lat: 48.8566, lng: 2.3522 },
  'London': { lat: 51.5074, lng: -0.1278 },
};

declare global {
  interface Window {
    initMap?: () => void;
  }
}

const PropertyMap: React.FC<PropertyMapProps> = ({ properties, city, onPropertyHover }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);
  const infoWindowRef = useRef<google.maps.InfoWindow | null>(null);
  const [apiKey, setApiKey] = useState('');
  const [inputKey, setInputKey] = useState('');
  const [mapError, setMapError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!mapRef.current || !apiKey) return;

    const loadGoogleMapsScript = () => {
      return new Promise<void>((resolve, reject) => {
        // Check if script already exists
        const existingScript = document.querySelector('script[src*="maps.googleapis.com"]');
        if (existingScript) {
          existingScript.remove();
        }

        const script = document.createElement('script');
        script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
        script.async = true;
        script.defer = true;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('Failed to load Google Maps script'));
        document.head.appendChild(script);
      });
    };

    const initMap = async () => {
      setIsLoading(true);
      try {
        await loadGoogleMapsScript();

        if (!mapRef.current) return;

        const cityCenter = cityCoordinates[city] || { lat: 40.7128, lng: -74.0060 };

        // Initialize map
        const map = new google.maps.Map(mapRef.current, {
          center: cityCenter,
          zoom: 12,
          styles: [
            {
              featureType: 'poi',
              elementType: 'labels',
              stylers: [{ visibility: 'off' }],
            },
          ],
          mapTypeControl: false,
          streetViewControl: false,
        });

        mapInstanceRef.current = map;

        // Create info window
        infoWindowRef.current = new google.maps.InfoWindow();

        // Clear existing markers
        markersRef.current.forEach(marker => marker.setMap(null));
        markersRef.current = [];

        // Add markers for each property
        properties.forEach((property) => {
          // Use property coordinates if available, otherwise spread them around the city center
          let position: google.maps.LatLngLiteral;
          
          if (property.coordinates && typeof property.coordinates === 'object' && 'lat' in property.coordinates && 'lng' in property.coordinates) {
            position = property.coordinates as google.maps.LatLngLiteral;
          } else {
            position = {
              lat: cityCenter.lat + (Math.random() - 0.5) * 0.1,
              lng: cityCenter.lng + (Math.random() - 0.5) * 0.1,
            };
          }

          // Create standard marker with custom icon
          const marker = new google.maps.Marker({
            map,
            position,
            title: property.title,
            label: {
              text: `$${property.price}`,
              color: '#000',
              fontSize: '12px',
              fontWeight: 'bold',
            },
            icon: {
              path: google.maps.SymbolPath.CIRCLE,
              fillColor: '#ffffff',
              fillOpacity: 1,
              strokeColor: '#3b82f6',
              strokeWeight: 2,
              scale: 20,
            },
          });

          // Add click listener
          marker.addListener('click', () => {
            const contentString = `
              <div style="max-width: 250px; font-family: system-ui, -apple-system, sans-serif;">
                <img src="${property.imageUrl}" alt="${property.title}" style="width: 100%; height: 120px; object-fit: cover; border-radius: 8px; margin-bottom: 8px;" />
                <h3 style="font-weight: 600; font-size: 14px; margin-bottom: 4px; color: #1a1a1a;">${property.title}</h3>
                <p style="font-size: 12px; color: #666; margin-bottom: 8px;">${property.location}</p>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <div style="display: flex; align-items: center; gap: 4px;">
                    <span style="color: #facc15;">⭐</span>
                    <span style="font-weight: 600; font-size: 12px;">${property.rating}</span>
                    <span style="font-size: 12px; color: #666;">(${property.reviewCount})</span>
                  </div>
                  <div style="text-align: right;">
                    <div style="font-weight: 700; font-size: 14px;">$${property.price}</div>
                    <div style="font-size: 11px; color: #666;">per night</div>
                  </div>
                </div>
              </div>
            `;

            infoWindowRef.current?.setContent(contentString);
            infoWindowRef.current?.open(map, marker);
          });

          markersRef.current.push(marker);
        });

        setMapError(false);
        setIsLoading(false);
      } catch (error) {
        console.error('Error loading Google Maps:', error);
        setMapError(true);
        setIsLoading(false);
      }
    };

    initMap();

    return () => {
      markersRef.current.forEach(marker => marker.setMap(null));
      markersRef.current = [];
    };
  }, [properties, city, apiKey]);

  if (!apiKey) {
    return (
      <div className="h-full relative bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 dark:from-blue-950 dark:via-green-950 dark:to-blue-900 rounded-2xl overflow-hidden shadow-lg flex items-center justify-center">
        <Card className="p-6 max-w-md">
          <div className="text-center mb-4">
            <MapPin className="h-12 w-12 text-primary mx-auto mb-3" />
            <h3 className="text-lg font-semibold mb-2">Enable Google Maps</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Enter your Google Maps API key to view properties on an interactive map
            </p>
          </div>
          <div className="space-y-3">
            <Input
              type="text"
              placeholder="Enter Google Maps API Key"
              value={inputKey}
              onChange={(e) => setInputKey(e.target.value)}
            />
            <Button 
              onClick={() => setApiKey(inputKey)} 
              className="w-full"
              disabled={!inputKey}
            >
              Load Map
            </Button>
            <p className="text-xs text-muted-foreground text-center">
              Get your API key from{' '}
              <a 
                href="https://console.cloud.google.com/google/maps-apis" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Google Cloud Console
              </a>
            </p>
          </div>
        </Card>
      </div>
    );
  }

  if (mapError) {
    return (
      <div className="h-full relative bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 dark:from-blue-950 dark:via-green-950 dark:to-blue-900 rounded-2xl overflow-hidden shadow-lg flex items-center justify-center">
        <Card className="p-6 max-w-md text-center">
          <h3 className="text-lg font-semibold mb-2 text-destructive">Map Loading Error</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Failed to load Google Maps. Please check your API key and try again.
          </p>
          <Button onClick={() => { setApiKey(''); setInputKey(''); }}>
            Enter Different API Key
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="h-full relative rounded-2xl overflow-hidden shadow-lg">
      <div ref={mapRef} className="w-full h-full" />
      
      {isLoading && (
        <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-2"></div>
            <p className="text-sm text-muted-foreground">Loading map...</p>
          </div>
        </div>
      )}
      
      {/* Map Info Overlay */}
      <div className="absolute top-6 left-6 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg z-10 pointer-events-none">
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4 text-primary" />
          <span className="font-semibold text-foreground">{properties.length} properties in {city}</span>
        </div>
      </div>
    </div>
  );
};

export default PropertyMap;
