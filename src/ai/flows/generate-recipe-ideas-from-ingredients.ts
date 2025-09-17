'use server';
/**
 * @fileOverview This file defines a Genkit flow that generates recipe ideas based on a list of ingredients provided by the user.
 *
 * - generateRecipeIdeasFromIngredients - A function that takes a list of ingredients and returns recipe ideas.
 * - GenerateRecipeIdeasFromIngredientsInput - The input type for the generateRecipeIdeasFromIngredients function.
 * - GenerateRecipeIdeasFromIngredientsOutput - The return type for the generateRecipeIdeasFromIngredients function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRecipeIdeasFromIngredientsInputSchema = z.object({
  ingredients: z
    .string()
    .describe('A comma-separated list of ingredients the user has on hand.'),
  dietaryRestrictions: z
    .string()
    .optional()
    .describe('Any dietary restrictions the user has, such as vegetarian, vegan, or gluten-free.'),
});
export type GenerateRecipeIdeasFromIngredientsInput =
  z.infer<typeof GenerateRecipeIdeasFromIngredientsInputSchema>;

const GenerateRecipeIdeasFromIngredientsOutputSchema = z.object({
  recipeIdeas: z
    .array(z.string())
    .describe('A list of recipe ideas that utilize the provided ingredients.'),
});
export type GenerateRecipeIdeasFromIngredientsOutput =
  z.infer<typeof GenerateRecipeIdeasFromIngredientsOutputSchema>;

export async function generateRecipeIdeasFromIngredients(
  input: GenerateRecipeIdeasFromIngredientsInput
): Promise<GenerateRecipeIdeasFromIngredientsOutput> {
  return generateRecipeIdeasFromIngredientsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRecipeIdeasFromIngredientsPrompt',
  input: {schema: GenerateRecipeIdeasFromIngredientsInputSchema},
  output: {schema: GenerateRecipeIdeasFromIngredientsOutputSchema},
  prompt: `You are a recipe idea generator. Given a list of ingredients and dietary restrictions, you will suggest a list of recipe ideas.

Ingredients: {{{ingredients}}}
Dietary Restrictions: {{{dietaryRestrictions}}}

Recipe Ideas:`,
});

const generateRecipeIdeasFromIngredientsFlow = ai.defineFlow(
  {
    name: 'generateRecipeIdeasFromIngredientsFlow',
    inputSchema: GenerateRecipeIdeasFromIngredientsInputSchema,
    outputSchema: GenerateRecipeIdeasFromIngredientsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
