'use server';
/**
 * @fileOverview A Genkit flow that converts natural language property descriptions into structured search criteria.
 *
 * - naturalLanguagePropertySearch - A function that takes a natural language description and returns structured property search criteria.
 * - NaturalLanguagePropertySearchInput - The input type for the naturalLanguagePropertySearch function.
 * - NaturalLanguagePropertySearchOutput - The return type for the naturalLanguagePropertySearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NaturalLanguagePropertySearchInputSchema = z.object({
  description: z.string().describe('A natural language description of the ideal property, e.g., "a family-friendly house with a big garden near public transport and good schools".'),
});
export type NaturalLanguagePropertySearchInput = z.infer<typeof NaturalLanguagePropertySearchInputSchema>;

const NaturalLanguagePropertySearchOutputSchema = z.object({
  locationKeywords: z.array(z.string()).optional().describe('Keywords related to the desired location, e.g., ["near public transport", "good schools", "Abuja"].'),
  minPrice: z.number().optional().describe('Minimum desired price for the property.'),
  maxPrice: z.number().optional().describe('Maximum desired price for the property.'),
  propertyTypes: z.array(z.enum(['house', 'apartment', 'condo', 'land', 'commercial', 'other'])).optional().describe('Desired types of property, e.g., ["house", "apartment"].'),
  minBedrooms: z.number().int().optional().describe('Minimum number of bedrooms.'),
  minBathrooms: z.number().int().optional().describe('Minimum number of bathrooms.'),
  features: z.array(z.string()).optional().describe('Key features or amenities, e.g., ["big garden", "family-friendly", "swimming pool", "balcony"].'),
  forSale: z.boolean().optional().describe('True if the user is looking to buy.'),
  forRent: z.boolean().optional().describe('True if the user is looking to rent.'),
  otherKeywords: z.array(z.string()).optional().describe('Any other relevant keywords not captured by specific fields.'),
});
export type NaturalLanguagePropertySearchOutput = z.infer<typeof NaturalLanguagePropertySearchOutputSchema>;

export async function naturalLanguagePropertySearch(input: NaturalLanguagePropertySearchInput): Promise<NaturalLanguagePropertySearchOutput> {
  return naturalLanguagePropertySearchFlow(input);
}

const naturalLanguagePropertySearchPrompt = ai.definePrompt({
  name: 'naturalLanguagePropertySearchPrompt',
  input: {schema: NaturalLanguagePropertySearchInputSchema},
  output: {schema: NaturalLanguagePropertySearchOutputSchema},
  prompt: `You are an AI assistant that extracts structured property search criteria from a natural language description.
Your goal is to parse the user's request and output a JSON object containing the identified criteria.

If a piece of information is not explicitly mentioned, omit that field from the output.
If the user specifies they are looking to buy, set 'forSale' to true. If they specify they are looking to rent, set 'forRent' to true. If both are mentioned, omit both. If neither is clearly specified, omit both.

Natural Language Description: {{{description}}}

Output the structured search criteria in JSON format according to the output schema.`,
});

const naturalLanguagePropertySearchFlow = ai.defineFlow(
  {
    name: 'naturalLanguagePropertySearchFlow',
    inputSchema: NaturalLanguagePropertySearchInputSchema,
    outputSchema: NaturalLanguagePropertySearchOutputSchema,
  },
  async (input) => {
    const {output} = await naturalLanguagePropertySearchPrompt(input);
    return output!;
  }
);
