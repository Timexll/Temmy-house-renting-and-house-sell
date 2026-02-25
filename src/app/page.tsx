
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PropertyCard from '@/components/property/PropertyCard';
import { MOCK_PROPERTIES } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, MapPin, Building, Banknote } from 'lucide-react';

export default function Home() {
  const featuredProperties = MOCK_PROPERTIES.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div 
              className="absolute inset-0 bg-cover bg-center" 
              style={{ backgroundImage: "url('https://picsum.photos/seed/re-hero/1920/1080')" }}
            />
            <div className="absolute inset-0 bg-primary/40 backdrop-blur-[2px]" />
          </div>

          <div className="container relative z-10 px-4 text-center text-white space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="space-y-4 max-w-3xl mx-auto">
              <h1 className="text-5xl md:text-7xl font-headline font-bold leading-tight">
                Find Your Perfect <span className="text-accent">Dream Home</span>
              </h1>
              <p className="text-lg md:text-xl text-white/90 font-light max-w-2xl mx-auto">
                Discover the best luxury properties for sale and rent in the most prestigious locations.
              </p>
            </div>

            <div className="max-w-4xl mx-auto bg-white/95 backdrop-blur-md p-2 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-2">
              <div className="flex-1 flex items-center px-4 border-b md:border-b-0 md:border-r py-3">
                <MapPin className="h-5 w-5 text-primary mr-3" />
                <Input 
                  placeholder="Location (e.g. Abuja)" 
                  className="border-0 bg-transparent focus-visible:ring-0 text-primary placeholder:text-muted-foreground"
                />
              </div>
              <div className="flex-1 flex items-center px-4 border-b md:border-b-0 md:border-r py-3">
                <Building className="h-5 w-5 text-primary mr-3" />
                <select className="bg-transparent border-0 outline-none text-primary w-full text-sm">
                  <option>Property Type</option>
                  <option>House</option>
                  <option>Apartment</option>
                  <option>Condo</option>
                </select>
              </div>
              <div className="flex-1 flex items-center px-4 py-3">
                <Banknote className="h-5 w-5 text-primary mr-3" />
                <select className="bg-transparent border-0 outline-none text-primary w-full text-sm">
                  <option>Price Range</option>
                  <option>Under ₦50M</option>
                  <option>₦50M - ₦200M</option>
                  <option>Above ₦200M</option>
                </select>
              </div>
              <Button className="md:w-32 h-14 rounded-xl text-lg font-semibold">
                Search
              </Button>
            </div>
          </div>
        </section>

        {/* Categories / Stats */}
        <section className="py-16 bg-white border-y">
          <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Properties for Sale', count: '1,200+' },
              { label: 'Properties for Rent', count: '850+' },
              { label: 'Happy Clients', count: '5,000+' },
              { label: 'Qualified Agents', count: '150+' },
            ].map((stat, i) => (
              <div key={i} className="text-center space-y-1">
                <div className="text-3xl font-headline font-bold text-primary">{stat.count}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Properties */}
        <section className="py-20 container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="space-y-2">
              <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Featured Listings</h2>
              <p className="text-muted-foreground">Handpicked properties just for you in your favorite locations.</p>
            </div>
            <Link href="/properties">
              <Button variant="link" className="text-primary font-semibold text-lg p-0">
                Browse All Properties →
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-white">
          <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-xl space-y-6">
              <h2 className="text-4xl font-headline font-bold">Ready to list your own property?</h2>
              <p className="text-white/80 text-lg">
                Join thousands of homeowners and agents who trust Temmy Estates to find the right buyers and tenants.
              </p>
              <div className="flex gap-4 pt-2">
                <Link href="/admin/add">
                  <Button className="bg-accent hover:bg-accent/90 text-white border-0 h-12 px-8 text-lg rounded-xl">
                    Get Started Now
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" className="border-white text-white hover:bg-white/10 h-12 px-8 text-lg rounded-xl">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative w-full md:w-[450px] aspect-square rounded-2xl overflow-hidden border-8 border-white/10">
              <img 
                src="https://picsum.photos/seed/re-cta/600/600" 
                alt="Modern Architecture" 
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
