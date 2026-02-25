
"use client";

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PropertyCard from '@/components/property/PropertyCard';
import { MOCK_PROPERTIES } from '@/lib/mock-data';
import { Heart, Home, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function WatchlistPage() {
  const savedProperties = MOCK_PROPERTIES.slice(0, 2); // Simulated saved properties

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-grow py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-10">
            <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center">
              <Heart className="h-6 w-6 text-primary" />
            </div>
            <h1 className="text-4xl font-headline font-bold text-primary">Your Watchlist</h1>
          </div>

          {savedProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {savedProperties.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center space-y-6 max-w-2xl mx-auto border shadow-sm">
              <div className="mx-auto h-20 w-20 rounded-full bg-slate-50 flex items-center justify-center mb-4">
                <Heart className="h-10 w-10 text-slate-300" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-headline font-bold text-primary">Your Watchlist is Empty</h2>
                <p className="text-muted-foreground">You haven't saved any properties yet. Start browsing to find your dream home!</p>
              </div>
              <Link href="/properties">
                <Button className="h-12 px-8 gap-2 mt-4 rounded-xl">
                  Explore Properties
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          )}

          {/* Quick Stats or Recs */}
          {savedProperties.length > 0 && (
            <div className="mt-20 bg-white p-8 rounded-3xl border shadow-sm">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                    <Home className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-headline font-bold text-primary">Want to see more like these?</h3>
                    <p className="text-sm text-muted-foreground">We've found 15 more properties matching your interests.</p>
                  </div>
                </div>
                <Link href="/properties">
                  <Button variant="outline" className="h-12 border-primary text-primary hover:bg-primary hover:text-white rounded-xl">
                    View Recommendations
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
