import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import PropertyCard from "@/components/PropertyCard";
import PropertyMap from "@/components/PropertyMap";
import Footer from "@/components/Footer";
import { groupPropertiesByCity } from "@/data/properties";
import { Button } from "@/components/ui/button";

const CityProperties = () => {
  const { city } = useParams<{ city: string }>();
  const propertiesByCity = groupPropertiesByCity();
  const cityProperties = city ? propertiesByCity[city] : [];

  if (!city || !cityProperties.length) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-semibold text-foreground mb-4">
              No properties found for this location
            </h1>
            <Link to="/">
              <Button variant="outline">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <Link to="/">
            <Button variant="outline" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-3xl font-semibold text-foreground mb-2">
            Places to stay in {city}
          </h1>
          <p className="text-muted-foreground">
            {cityProperties.length} {cityProperties.length === 1 ? 'property' : 'properties'} available
          </p>
        </div>
        
        <div className="flex gap-8 min-h-[600px]">
          {/* Properties List */}
          <div className="flex-1">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {cityProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  id={property.id}
                  title={property.title}
                  location={property.location}
                  rating={property.rating}
                  reviewCount={property.reviewCount}
                  price={property.price}
                  imageUrl={property.imageUrl}
                  isNew={property.isNew}
                />
              ))}
            </div>
          </div>
          
          {/* Map */}
          <div className="flex-1">
            <PropertyMap properties={cityProperties} city={city} />
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default CityProperties;