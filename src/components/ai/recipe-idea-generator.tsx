'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { generateRecipeIdeasFromIngredients, GenerateRecipeIdeasFromIngredientsOutput } from '@/ai/flows/generate-recipe-ideas-from-ingredients';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Sparkles } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

const formSchema = z.object({
  ingredients: z.string().min(1, 'Please list the ingredients you have.'),
  dietaryRestrictions: z.string().optional(),
});

export function RecipeIdeaGenerator() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerateRecipeIdeasFromIngredientsOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ingredients: '',
      dietaryRestrictions: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const response = await generateRecipeIdeasFromIngredients(values);
      setResult(response);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'An unknown error occurred.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Idea Generator</CardTitle>
        <CardDescription>Don't know what to cook? List your ingredients and let AI inspire you.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="ingredients"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>What's in your pantry?</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., ground beef, tortillas, cheese, lettuce, salsa" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="dietaryRestrictions"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Dietary Restrictions (optional)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., dairy-free" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={loading}>
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
              Generate Ideas
            </Button>
          </form>
        </Form>
        {error && (
            <Alert variant="destructive" className="mt-4">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
        {result && (
            <div className="mt-6">
                <h3 className="text-lg font-semibold mb-2">Recipe Ideas:</h3>
                <ul className="list-disc list-inside space-y-2 rounded-md border p-4 bg-muted/50">
                    {result.recipeIdeas.map((idea, index) => (
                        <li key={index}>{idea}</li>
                    ))}
                </ul>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
