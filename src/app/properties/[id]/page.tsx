
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import InquiryForm from '@/components/property/InquiryForm';
import PropertyAIOverview from '@/components/property/PropertyAIOverview';
import { MOCK_PROPERTIES } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { Bed, Bath, Square, MapPin, Share2, Heart, ArrowLeft, Calendar, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';

export default async function PropertyDetailsPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const property = MOCK_PROPERTIES.find((p) => p.id === id);

  if (!property) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-grow pt-8 pb-20">
        <div className="container mx-auto px-4">
          {/* Top Bar */}
          <div className="flex items-center justify-between mb-8">
            <Link href="/properties">
              <Button variant="ghost" className="gap-2 -ml-4">
                <ArrowLeft className="h-4 w-4" />
                Back to Listings
              </Button>
            </Link>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" className="rounded-full">
                <Share2 className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full">
                <Heart className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Column: Images and Details */}
            <div className="lg:col-span-2 space-y-8">
              {/* Image Gallery Grid */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 aspect-video md:aspect-[2/1]">
                <div className="md:col-span-3 rounded-2xl overflow-hidden relative">
                  <img src={property.images[0]} alt={property.title} className="w-full h-full object-cover" />
                </div>
                <div className="hidden md:flex flex-col gap-4">
                  <div className="flex-1 rounded-2xl overflow-hidden relative">
                     <img src={property.images[1] || "https://picsum.photos/seed/re-alt1/400/300"} alt="Alt 1" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 rounded-2xl overflow-hidden relative group cursor-pointer">
                     <img src="https://picsum.photos/seed/re-alt2/400/300" alt="Alt 2" className="w-full h-full object-cover" />
                     <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white font-bold text-lg group-hover:bg-black/50 transition-colors">
                       +5 Photos
                     </div>
                  </div>
                </div>
              </div>

              {/* Title and Stats */}
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-primary text-sm px-3 py-1">For {property.status.charAt(0).toUpperCase() + property.status.slice(1)}</Badge>
                  <Badge variant="outline" className="border-primary text-primary text-sm px-3 py-1">{property.type.charAt(0).toUpperCase() + property.type.slice(1)}</Badge>
                </div>
                <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">{property.title}</h1>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-5 w-5 text-accent" />
                  <span className="text-lg">{property.location}</span>
                </div>
              </div>

              <div className="grid grid-cols-3 md:grid-cols-4 gap-6 py-8 border-y border-slate-100">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-muted-foreground text-sm">
                    <Bed className="h-4 w-4" />
                    <span>Bedrooms</span>
                  </div>
                  <p className="text-xl font-bold text-primary">{property.bedrooms}</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-muted-foreground text-sm">
                    <Bath className="h-4 w-4" />
                    <span>Bathrooms</span>
                  </div>
                  <p className="text-xl font-bold text-primary">{property.bathrooms}</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-muted-foreground text-sm">
                    <Square className="h-4 w-4" />
                    <span>Square Ft</span>
                  </div>
                  <p className="text-xl font-bold text-primary">{property.sqft.toLocaleString()}</p>
                </div>
                <div className="hidden md:block space-y-1">
                  <div className="flex items-center gap-2 text-muted-foreground text-sm">
                    <Calendar className="h-4 w-4" />
                    <span>Listed On</span>
                  </div>
                  <p className="text-xl font-bold text-primary">{new Date(property.createdAt).toLocaleDateString()}</p>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-4">
                <h2 className="text-2xl font-headline font-bold text-primary">About this Property</h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {property.description}
                </p>
              </div>

              {/* AI Summary Section */}
              <PropertyAIOverview property={property} />

              {/* Features */}
              <div className="space-y-6">
                <h2 className="text-2xl font-headline font-bold text-primary">Key Features</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {property.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl">
                      <ShieldCheck className="h-5 w-5 text-accent shrink-0" />
                      <span className="text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                  {/* Additional generic features */}
                  <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl">
                    <ShieldCheck className="h-5 w-5 text-accent shrink-0" />
                    <span className="text-sm font-medium">Modern Kitchen</span>
                  </div>
                  <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl">
                    <ShieldCheck className="h-5 w-5 text-accent shrink-0" />
                    <span className="text-sm font-medium">Private Parking</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Pricing and Inquiry */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white p-8 rounded-2xl border shadow-lg space-y-6 sticky top-24">
                <div className="space-y-1">
                  <p className="text-muted-foreground text-sm uppercase tracking-wider font-semibold">Listing Price</p>
                  <div className="text-4xl font-headline font-bold text-primary">
                    ₦{property.price.toLocaleString()}
                    {property.status === 'rent' && <span className="text-base font-normal text-muted-foreground"> / annum</span>}
                  </div>
                </div>

                <div className="pt-6 border-t space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="h-14 w-14 rounded-full bg-slate-100 overflow-hidden shrink-0">
                      <img src="https://picsum.photos/seed/agent/100/100" alt="Agent" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary">Tunde Adebayo</h4>
                      <p className="text-sm text-muted-foreground italic">Lead Property Agent</p>
                    </div>
                  </div>
                  
                  <InquiryForm propertyTitle={property.title} />
                  
                  <Button variant="outline" className="w-full h-12 border-primary text-primary hover:bg-primary hover:text-white transition-colors">
                    Schedule a Viewing
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
