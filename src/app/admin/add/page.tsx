
"use client";

import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from '@/hooks/use-toast';
import { PlusCircle, Sparkles, Loader2, Image as ImageIcon, CheckCircle2 } from 'lucide-react';
import { generatePropertyDescription } from '@/ai/flows/ai-description-generator';

export default function AddPropertyPage() {
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [type, setType] = useState('house');
  const [status, setStatus] = useState('sale');
  const [price, setPrice] = useState('');
  const [bedrooms, setBedrooms] = useState('1');
  const [bathrooms, setBathrooms] = useState('1');
  const [sqft, setSqft] = useState('');
  const [description, setDescription] = useState('');

  const handleAIDescription = async () => {
    if (!title || !location) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please provide a title and location first to help the AI.",
      });
      return;
    }

    setIsGenerating(true);
    try {
      const result = await generatePropertyDescription({
        title,
        location,
        bedrooms: parseInt(bedrooms),
        bathrooms: parseInt(bathrooms),
        propertyType: type,
        squareFootage: parseInt(sqft) || undefined,
        amenities: ['Private parking', 'Security', 'Modern kitchen'],
        uniqueSellingPoints: ['Prime location', 'Excellent views']
      });
      setDescription(result.description);
      toast({
        title: "AI Description Generated!",
        description: "Review and edit the text below as needed.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "AI Generation Failed",
        description: "Something went wrong while generating the description.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Property Submitted",
        description: "Your property has been sent to the admin for approval.",
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      <main className="flex-grow py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-10 space-y-2">
            <h1 className="text-4xl font-headline font-bold text-primary">List Your Property</h1>
            <p className="text-muted-foreground text-lg">Provide details about your property to find potential buyers or tenants.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="bg-white p-8 rounded-2xl border shadow-sm space-y-6">
              <h2 className="text-xl font-headline font-bold text-primary pb-2 border-b">Basic Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Property Title</Label>
                  <Input 
                    id="title" 
                    placeholder="e.g. Modern 5 Bedroom Villa" 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input 
                    id="location" 
                    placeholder="e.g. Maitama, Abuja" 
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label>Property Type</Label>
                  <Select value={type} onValueChange={setType}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="house">House</SelectItem>
                      <SelectItem value="apartment">Apartment</SelectItem>
                      <SelectItem value="condo">Condo</SelectItem>
                      <SelectItem value="land">Land</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Listing For</Label>
                  <Select value={status} onValueChange={setStatus}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sale">Sale</SelectItem>
                      <SelectItem value="rent">Rent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="price">Price (₦)</Label>
                  <Input 
                    id="price" 
                    type="number" 
                    placeholder="0.00" 
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border shadow-sm space-y-6">
              <h2 className="text-xl font-headline font-bold text-primary pb-2 border-b">Details & Features</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label>Bedrooms</Label>
                  <Select value={bedrooms} onValueChange={setBedrooms}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {[1,2,3,4,5,6].map(n => <SelectItem key={n} value={n.toString()}>{n}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Bathrooms</Label>
                  <Select value={bathrooms} onValueChange={setBathrooms}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {[1,2,3,4,5,6].map(n => <SelectItem key={n} value={n.toString()}>{n}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sqft">Square Footage</Label>
                  <Input 
                    id="sqft" 
                    type="number" 
                    placeholder="sq ft" 
                    value={sqft}
                    onChange={(e) => setSqft(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="description">Property Description</Label>
                  <Button 
                    type="button" 
                    variant="ghost" 
                    size="sm" 
                    className="text-primary gap-2 h-8 px-2 hover:bg-primary/5 border border-primary/20"
                    onClick={handleAIDescription}
                    disabled={isGenerating}
                  >
                    {isGenerating ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />}
                    Write with AI
                  </Button>
                </div>
                <Textarea 
                  id="description" 
                  placeholder="Tell potential buyers about your property..." 
                  className="min-h-[200px]"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border shadow-sm space-y-6">
              <h2 className="text-xl font-headline font-bold text-primary pb-2 border-b">Property Images</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="aspect-square border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center gap-2 text-muted-foreground hover:border-accent hover:text-accent transition-colors cursor-pointer bg-slate-50">
                  <ImageIcon className="h-8 w-8" />
                  <span className="text-xs font-medium">Add Cover</span>
                </div>
                {[1,2,3].map(i => (
                  <div key={i} className="aspect-square border border-slate-100 rounded-xl bg-slate-50" />
                ))}
              </div>
              <p className="text-xs text-muted-foreground text-center">Drag and drop images here. Supported: JPG, PNG, WEBP (Max 5MB per image)</p>
            </div>

            <div className="flex gap-4">
              <Button type="submit" className="flex-grow h-14 text-lg font-bold gap-2" disabled={isSubmitting}>
                {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <CheckCircle2 className="h-5 w-5" />}
                Submit for Approval
              </Button>
              <Button type="button" variant="outline" className="h-14 px-10 text-lg">
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
