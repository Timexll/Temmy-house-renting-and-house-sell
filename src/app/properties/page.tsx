
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PropertyCard from '@/components/property/PropertyCard';
import { MOCK_PROPERTIES } from '@/lib/mock-data';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function PropertiesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-grow">
        {/* Header & Quick Search */}
        <div className="bg-primary pt-12 pb-20 text-white">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-headline font-bold mb-6">Explore Properties</h1>
            <div className="max-w-3xl flex gap-2">
              <div className="relative flex-grow">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input 
                  placeholder="Search by city, neighborhood, or keyword..." 
                  className="pl-10 h-14 bg-white text-primary rounded-xl"
                />
              </div>
              <Button className="h-14 px-8 bg-accent hover:bg-accent/90 text-white rounded-xl">
                Search
              </Button>
            </div>
          </div>
        </div>

        {/* Filters & Results */}
        <div className="container mx-auto px-4 -mt-10 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Filters */}
            <aside className="lg:col-span-1 space-y-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-headline font-bold text-lg">Filters</h3>
                  <Button variant="ghost" size="sm" className="text-xs text-accent">Reset All</Button>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Listing Type</label>
                  <div className="flex gap-2">
                    <Button variant="secondary" className="flex-1 bg-primary text-white">Sale</Button>
                    <Button variant="outline" className="flex-1">Rent</Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Property Type</label>
                  <Select defaultValue="all">
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="house">House</SelectItem>
                      <SelectItem value="apartment">Apartment</SelectItem>
                      <SelectItem value="condo">Condo</SelectItem>
                      <SelectItem value="land">Land</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Price Range (₦)</label>
                  <div className="flex items-center gap-2">
                    <Input placeholder="Min" />
                    <span className="text-muted-foreground">-</span>
                    <Input placeholder="Max" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Bedrooms</label>
                  <Select defaultValue="any">
                    <SelectTrigger>
                      <SelectValue placeholder="Any" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any</SelectItem>
                      <SelectItem value="1">1+</SelectItem>
                      <SelectItem value="2">2+</SelectItem>
                      <SelectItem value="3">3+</SelectItem>
                      <SelectItem value="4">4+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button className="w-full">Apply Filters</Button>
              </div>
            </aside>

            {/* Main Content */}
            <div className="lg:col-span-3">
              <div className="flex items-center justify-between mb-8 text-sm">
                <p className="text-muted-foreground">Showing <span className="font-semibold text-primary">{MOCK_PROPERTIES.length}</span> properties</p>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">Sort by:</span>
                  <Select defaultValue="newest">
                    <SelectTrigger className="w-[180px] h-9">
                      <SelectValue placeholder="Newest" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="newest">Newest First</SelectItem>
                      <SelectItem value="price-asc">Price (Low to High)</SelectItem>
                      <SelectItem value="price-desc">Price (High to Low)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {MOCK_PROPERTIES.map((p) => (
                  <PropertyCard key={p.id} property={p} />
                ))}
              </div>

              {/* Pagination */}
              <div className="mt-12 flex justify-center gap-2">
                <Button variant="outline" disabled>Previous</Button>
                <Button variant="secondary" className="bg-primary text-white">1</Button>
                <Button variant="outline">2</Button>
                <Button variant="outline">3</Button>
                <Button variant="outline">Next</Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
