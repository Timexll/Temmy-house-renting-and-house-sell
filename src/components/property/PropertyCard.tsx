
import Link from 'next/link';
import Image from 'next/image';
import { Bed, Bath, Square, MapPin, Heart } from 'lucide-react';
import { Property } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <div className="group bg-white rounded-xl overflow-hidden border shadow-sm hover:shadow-md transition-shadow">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={property.images[0]}
          alt={property.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge className={property.status === 'sale' ? "bg-primary" : "bg-accent"}>
            For {property.status === 'sale' ? 'Sale' : 'Rent'}
          </Badge>
          <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm text-primary">
            {property.type.charAt(0).toUpperCase() + property.type.slice(1)}
          </Badge>
        </div>
        <Button
          variant="secondary"
          size="icon"
          className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white"
        >
          <Heart className="h-4 w-4 text-primary" />
        </Button>
      </div>

      <div className="p-5">
        <div className="flex flex-col gap-1 mb-3">
          <h3 className="font-headline font-bold text-lg text-primary line-clamp-1">
            {property.title}
          </h3>
          <div className="flex items-center gap-1 text-muted-foreground text-sm">
            <MapPin className="h-3 w-3" />
            <span>{property.location}</span>
          </div>
        </div>

        <div className="flex justify-between items-center mb-4">
          <div className="text-xl font-bold text-primary">
            ₦{property.price.toLocaleString()}
            {property.status === 'rent' && <span className="text-sm font-normal text-muted-foreground"> /yr</span>}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 py-3 border-t text-muted-foreground text-xs">
          <div className="flex items-center gap-1">
            <Bed className="h-3.5 w-3.5 text-accent" />
            <span>{property.bedrooms} Beds</span>
          </div>
          <div className="flex items-center gap-1">
            <Bath className="h-3.5 w-3.5 text-accent" />
            <span>{property.bathrooms} Baths</span>
          </div>
          <div className="flex items-center gap-1">
            <Square className="h-3.5 w-3.5 text-accent" />
            <span>{property.sqft} sqft</span>
          </div>
        </div>

        <Link href={`/properties/${property.id}`}>
          <Button className="w-full mt-2 font-medium" variant="outline">
            View Details
          </Button>
        </Link>
      </div>
    </div>
  );
}
