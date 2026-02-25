'use server';
/**
 * @fileOverview An AI agent that generates a concise summary, pros, and cons for a property listing.
 *
 * - propertySummaryGenerator - A function that generates a summary for a property.
 * - PropertySummaryGeneratorInput - The input type for the propertySummaryGenerator function.
 * - PropertySummaryGeneratorOutput - The return type for the propertySummaryGenerator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PropertySummaryGeneratorInputSchema = z.object({
  title: z.string().describe('The title of the property listing.'),
  description: z.string().describe('The full description of the property.'),
  location: z.string().describe('The location of the property (e.g., city, neighborhood).'),
  price: z.string().describe('The price of the property (e.g., "$500,000", "$2,500/month").'),
  type: z.enum(['house', 'apartment', 'condo', 'townhouse', 'land', 'commercial', 'other']).describe('The type of property.'),
  features: z.array(z.string()).describe('A list of key features of the property (e.g., "3 bedrooms", "2 bathrooms", "balcony", "garden").').optional(),
});
export type PropertySummaryGeneratorInput = z.infer<typeof PropertySummaryGeneratorInputSchema>;

const PropertySummaryGeneratorOutputSchema = z.object({
  summary: z.string().describe('A concise, one-paragraph summary of the property, highlighting its most important aspects.'),
  pros: z.array(z.string()).describe('A list of significant advantages or positive aspects of the property.'),
  cons: z.array(z.string()).describe('A list of potential disadvantages or negative aspects of the property.'),
});
export type PropertySummaryGeneratorOutput = z.infer<typeof PropertySummaryGeneratorOutputSchema>;

export async function propertySummaryGenerator(input: PropertySummaryGeneratorInput): Promise<PropertySummaryGeneratorOutput> {
  return propertySummaryGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'propertySummaryGeneratorPrompt',
  input: {schema: PropertySummaryGeneratorInputSchema},
  output: {schema: PropertySummaryGeneratorOutputSchema},
  prompt: `You are an AI assistant specialized in real estate. Your task is to provide a concise summary, and list pros and cons for a given property listing.

Property Title: {{{title}}}
Property Type: {{{type}}}
Location: {{{location}}}
Price: {{{price}}}
Description: {{{description}}}

{{#if features}}
Key Features:
{{#each features}}
- {{{this}}}
{{/each}}
{{/if}}

Based on the provided information, generate a one-paragraph summary, a list of pros, and a list of cons for this property. Focus on highlighting the most important features and potential drawbacks for a prospective buyer or renter.`,
});

const propertySummaryGeneratorFlow = ai.defineFlow(
  {
    name: 'propertySummaryGeneratorFlow',
    inputSchema: PropertySummaryGeneratorInputSchema,
    outputSchema: PropertySummaryGeneratorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
