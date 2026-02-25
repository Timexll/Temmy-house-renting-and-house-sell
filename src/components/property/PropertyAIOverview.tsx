
"use client";

import { useState, useEffect } from 'react';
import { Property } from '@/lib/types';
import { propertySummaryGenerator, PropertySummaryGeneratorOutput } from '@/ai/flows/property-summary-generator';
import { Sparkles, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function PropertyAIOverview({ property }: { property: Property }) {
  const [summary, setSummary] = useState<PropertySummaryGeneratorOutput | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSummary() {
      try {
        const result = await propertySummaryGenerator({
          title: property.title,
          description: property.description,
          location: property.location,
          price: `₦${property.price.toLocaleString()}`,
          type: property.type,
          features: property.features,
        });
        setSummary(result);
      } catch (error) {
        console.error("AI Generation failed", error);
      } finally {
        setLoading(false);
      }
    }
    fetchSummary();
  }, [property]);

  if (loading) {
    return (
      <div className="bg-slate-50 p-6 rounded-2xl border flex flex-col items-center justify-center gap-4 min-h-[200px]">
        <Loader2 className="h-8 w-8 text-primary animate-spin" />
        <p className="text-muted-foreground animate-pulse">Generating AI Property Overview...</p>
      </div>
    );
  }

  if (!summary) return null;

  return (
    <div className="bg-primary/5 p-8 rounded-2xl border border-primary/10 space-y-6">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="h-5 w-5 text-primary" />
        <h3 className="font-headline font-bold text-xl text-primary">AI Quick Insights</h3>
        <Badge variant="outline" className="text-[10px] uppercase tracking-widest text-primary/60 border-primary/20 bg-white ml-auto">Powered by Gemini</Badge>
      </div>

      <p className="text-primary/80 leading-relaxed italic">
        "{summary.summary}"
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-primary font-bold">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            <span>Highlights</span>
          </div>
          <ul className="space-y-2">
            {summary.pros.map((pro, i) => (
              <li key={i} className="text-sm text-primary/70 flex gap-2">
                <span className="text-emerald-500">•</span>
                {pro}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-primary font-bold">
            <AlertCircle className="h-4 w-4 text-amber-500" />
            <span>Considerations</span>
          </div>
          <ul className="space-y-2">
            {summary.cons.map((con, i) => (
              <li key={i} className="text-sm text-primary/70 flex gap-2">
                <span className="text-amber-500">•</span>
                {con}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
