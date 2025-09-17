'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useApp } from '@/context/app-provider';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { PlusCircle } from 'lucide-react';

const recipeSchema = z.object({
  name: z.string().min(3, 'Recipe name must be at least 3 characters.'),
  prepTime: z.string().min(1, 'Prep time is required.'),
  cookTime: z.string().min(1, 'Cook time is required.'),
  cuisine: z.string().min(2, 'Cuisine is required.'),
  tags: z.string().min(1, 'Enter at least one tag, comma separated.'),
  ingredients: z.string().min(10, 'Ingredients are required.'),
  instructions: z.string().min(10, 'Instructions are required.'),
  imageUrl: z.string().url('Please enter a valid image URL.'),
  imageHint: z.string().optional(),
});

export function AddRecipeDialog() {
  const [open, setOpen] = useState(false);
  const { addRecipe } = useApp();

  const form = useForm<z.infer<typeof recipeSchema>>({
    resolver: zodResolver(recipeSchema),
    defaultValues: {
      name: '',
      prepTime: '',
      cookTime: '',
      cuisine: '',
      tags: '',
      ingredients: '',
      instructions: '',
      imageUrl: 'https://picsum.photos/seed/new/600/400',
      imageHint: 'custom recipe',
    },
  });

  function onSubmit(values: z.infer<typeof recipeSchema>) {
    addRecipe({
      ...values,
      ingredients: values.ingredients.split('\n').filter(line => line.trim() !== ''),
      instructions: values.instructions.split('\n').filter(line => line.trim() !== ''),
      tags: values.tags.split(',').map(tag => tag.trim()),
    });
    form.reset();
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 size-4" />
          Add Recipe
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle>Add a New Recipe</DialogTitle>
          <DialogDescription>
            Fill in the details below to add a new recipe to your collection.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Recipe Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Grandma's Lasagna" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField control={form.control} name="prepTime" render={({ field }) => (
                <FormItem><FormLabel>Prep Time</FormLabel><FormControl><Input placeholder="e.g., 20 mins" {...field} /></FormControl><FormMessage /></FormItem>
              )}/>
              <FormField control={form.control} name="cookTime" render={({ field }) => (
                <FormItem><FormLabel>Cook Time</FormLabel><FormControl><Input placeholder="e.g., 45 mins" {...field} /></FormControl><FormMessage /></FormItem>
              )}/>
            </div>
            <div className="grid grid-cols-2 gap-4">
               <FormField control={form.control} name="cuisine" render={({ field }) => (
                <FormItem><FormLabel>Cuisine</FormLabel><FormControl><Input placeholder="e.g., Italian" {...field} /></FormControl><FormMessage /></FormItem>
              )}/>
               <FormField control={form.control} name="tags" render={({ field }) => (
                <FormItem><FormLabel>Tags (comma-separated)</FormLabel><FormControl><Input placeholder="e.g., Dinner, Comfort Food" {...field} /></FormControl><FormMessage /></FormItem>
              )}/>
            </div>
            <FormField
              control={form.control}
              name="ingredients"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ingredients (one per line)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="1 lb ground beef&#10;1 box lasagna noodles..." {...field} rows={5} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="instructions"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Instructions (one step per line)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="1. Brown the beef...&#10;2. Cook the noodles..." {...field} rows={5} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit">Save Recipe</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
