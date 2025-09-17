'use client';

import Image from 'next/image';
import { AppHeader } from '@/components/app-header';
import { useApp } from '@/context/app-provider';
import { DAYS_OF_WEEK, MEAL_TYPES, Recipe } from '@/lib/types';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent } from '@/components/ui/card';
import { Clock } from 'lucide-react';

const RecipeDetails = ({ recipe }: { recipe: Recipe }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    <div className="md:col-span-1">
      <div className="relative aspect-video overflow-hidden rounded-lg">
        <Image src={recipe.imageUrl} alt={recipe.name} fill className="object-cover" data-ai-hint={recipe.imageHint} />
      </div>
    </div>
    <div className="md:col-span-2">
      <h4 className="font-semibold mb-2">Ingredients</h4>
      <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground mb-4">
        {recipe.ingredients.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
      <h4 className="font-semibold mb-2">Instructions</h4>
      <ol className="list-decimal list-inside space-y-2 text-sm">
        {recipe.instructions.map((step, i) => <li key={i}>{step}</li>)}
      </ol>
    </div>
  </div>
);

export default function PrepSchedulePage() {
  const { weeklyPlan } = useApp();

  const scheduledDays = DAYS_OF_WEEK.filter(day => 
    MEAL_TYPES.some(type => weeklyPlan[day][type] !== null)
  );

  return (
    <div className="flex flex-1 flex-col">
      <AppHeader title="Prep Schedule" />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <Card className="max-w-4xl mx-auto">
          <CardContent className="p-6">
            {scheduledDays.length > 0 ? (
              <Accordion type="single" collapsible className="w-full">
                {scheduledDays.map(day => (
                  <AccordionItem value={day} key={day}>
                    <AccordionTrigger className="text-xl font-semibold">{day}</AccordionTrigger>
                    <AccordionContent className="space-y-6 pt-4">
                      {MEAL_TYPES.map(type => {
                        const recipe = weeklyPlan[day][type];
                        if (!recipe) return null;
                        return (
                          <div key={type}>
                            <h3 className="text-lg font-semibold mb-2 text-baby-pink">{type}: {recipe.name}</h3>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                              <span className="flex items-center gap-1"><Clock className="size-4" /> Prep: {recipe.prepTime}</span>
                              <span className="flex items-center gap-1"><Clock className="size-4" /> Cook: {recipe.cookTime}</span>
                            </div>
                            <RecipeDetails recipe={recipe} />
                          </div>
                        );
                      })}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-20 text-center">
                <h3 className="text-xl font-semibold">No Meals Scheduled</h3>
                <p className="mt-2 text-muted-foreground">
                  Your prep schedule is empty. Add meals on the dashboard to see them here.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
