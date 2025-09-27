import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/data/properties";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Categories />
      
      {/* Property Listings */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {properties.map((property) => (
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
      </main>
    </div>
  );
};

export default Index;
