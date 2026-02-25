
"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Send, User, Mail, Phone } from 'lucide-react';

export default function InquiryForm({ propertyTitle }: { propertyTitle: string }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Inquiry Sent!",
        description: `Your message about ${propertyTitle} has been sent to the agent.`,
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="bg-white p-6 rounded-2xl border shadow-sm space-y-4">
      <div className="space-y-1">
        <h3 className="font-headline font-bold text-xl text-primary">Inquire About This Property</h3>
        <p className="text-sm text-muted-foreground">Fill out the form below and an agent will contact you soon.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 pt-2">
        <div className="space-y-3">
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Full Name" className="pl-10" required />
          </div>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input type="email" placeholder="Email Address" className="pl-10" required />
          </div>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input type="tel" placeholder="Phone Number" className="pl-10" required />
          </div>
          <Textarea 
            placeholder="I am interested in this property..." 
            className="min-h-[100px]" 
            required 
          />
        </div>

        <Button className="w-full h-12 gap-2" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : (
            <>
              <Send className="h-4 w-4" />
              Send Message
            </>
          )}
        </Button>
      </form>

      <div className="pt-4 border-t text-center">
        <p className="text-xs text-muted-foreground">
          By clicking "Send Message", you agree to our <span className="text-primary hover:underline cursor-pointer">Terms of Service</span>.
        </p>
      </div>
    </div>
  );
}
