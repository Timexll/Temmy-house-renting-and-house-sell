
import Link from 'next/link';
import { Home, Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Home className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-headline font-bold tracking-tight text-primary">
              Temmy Estates
            </span>
          </Link>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Temmy Estates is a premier real estate platform dedicated to connecting property seekers with their dream homes and investments.
          </p>
          <div className="flex gap-4">
            <Twitter className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
            <Facebook className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
            <Instagram className="h-5 w-5 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
          </div>
        </div>

        <div>
          <h4 className="font-headline font-semibold mb-4 text-primary">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/properties" className="text-muted-foreground hover:text-primary">All Properties</Link></li>
            <li><Link href="/watchlist" className="text-muted-foreground hover:text-primary">Watchlist</Link></li>
            <li><Link href="/admin" className="text-muted-foreground hover:text-primary">Admin Dashboard</Link></li>
            <li><Link href="/contact" className="text-muted-foreground hover:text-primary">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline font-semibold mb-4 text-primary">Property Types</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/properties?type=house" className="text-muted-foreground hover:text-primary">Houses for Sale</Link></li>
            <li><Link href="/properties?type=apartment" className="text-muted-foreground hover:text-primary">Apartments for Rent</Link></li>
            <li><Link href="/properties?type=land" className="text-muted-foreground hover:text-primary">Lands</Link></li>
            <li><Link href="/properties?type=commercial" className="text-muted-foreground hover:text-primary">Commercial Spaces</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="font-headline font-semibold mb-4 text-primary">Contact Us</h4>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-accent" />
            <span>123 Estates Way, Abuja, Nigeria</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Phone className="h-4 w-4 text-accent" />
            <span>+234 800 000 0000</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Mail className="h-4 w-4 text-accent" />
            <span>info@temmyestates.com</span>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t text-center text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} Temmy Estates. All rights reserved.
      </div>
    </footer>
  );
}
