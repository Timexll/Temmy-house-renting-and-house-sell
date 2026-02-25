'use server';
/**
 * @fileOverview An AI assistant for generating compelling and detailed property descriptions.
 *
 * - generatePropertyDescription - A function that handles the property description generation process.
 * - AiDescriptionGeneratorInput - The input type for the generatePropertyDescription function.
 * - AiDescriptionGeneratorOutput - The return type for the generatePropertyDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiDescriptionGeneratorInputSchema = z.object({
  title: z.string().describe('The title of the property listing.'),
  location: z.string().describe('The geographical location of the property (e.g., city, neighborhood).'),
  bedrooms: z.number().int().positive().describe('The number of bedrooms.'),
  bathrooms: z.number().int().positive().describe('The number of bathrooms.'),
  squareFootage: z.number().int().positive().optional().describe('The total square footage of the property.'),
  propertyType: z.string().describe('The type of property (e.g., house, apartment, condo).'),
  amenities: z.array(z.string()).optional().describe('A list of key amenities and features (e.g., swimming pool, garage, modern kitchen, garden).'),
  uniqueSellingPoints: z.array(z.string()).optional().describe('Any unique aspects that make the property stand out (e.g., historical significance, great views, walking distance to schools).'),
});
export type AiDescriptionGeneratorInput = z.infer<typeof AiDescriptionGeneratorInputSchema>;

const AiDescriptionGeneratorOutputSchema = z.object({
  description: z.string().describe('A comprehensive and engaging property description.'),
});
export type AiDescriptionGeneratorOutput = z.infer<typeof AiDescriptionGeneratorOutputSchema>;

export async function generatePropertyDescription(input: AiDescriptionGeneratorInput): Promise<AiDescriptionGeneratorOutput> {
  return aiDescriptionGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePropertyDescriptionPrompt',
  input: {schema: AiDescriptionGeneratorInputSchema},
  output: {schema: AiDescriptionGeneratorOutputSchema},
  prompt: `You are an expert real estate copywriter. Your task is to create a compelling and detailed property description based on the provided features. Highlight the property's best aspects to attract potential buyers or renters.

Property Title: {{{title}}}
Location: {{{location}}}
Bedrooms: {{{bedrooms}}}
Bathrooms: {{{bathrooms}}}
Property Type: {{{propertyType}}}
{{#if squareFootage}}
Square Footage: {{{squareFootage}}} sq ft
{{/if}}
{{#if amenities}}
Amenities: {{#each amenities}}- {{{this}}}
{{/each}}{{/if}}
{{#if uniqueSellingPoints}}
Unique Selling Points: {{#each uniqueSellingPoints}}- {{{this}}}
{{/each}}{{/if}}

Craft a detailed, engaging, and persuasive property description, focusing on the lifestyle it offers and its key benefits. Make sure the description is at least 200 words long and uses evocative language.`,
});

const aiDescriptionGeneratorFlow = ai.defineFlow(
  {
    name: 'aiDescriptionGeneratorFlow',
    inputSchema: AiDescriptionGeneratorInputSchema,
    outputSchema: AiDescriptionGeneratorOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
