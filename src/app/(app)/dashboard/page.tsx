'use client';

import Image from 'next/image';
import { AppHeader } from '@/components/app-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/app-provider';
import { DAYS_OF_WEEK, MEAL_TYPES, MealType, Recipe } from '@/lib/types';
import { PlusCircle, Utensils } from 'lucide-react';

const MealSlot = ({ type, recipe }: { type: MealType, recipe: Recipe | null }) => (
  <div className="flex items-start gap-4 pt-4">
    <div className="bg-accent rounded-full p-2">
      <Utensils className="size-5 text-accent-foreground" />
    </div>
    <div className="flex-1">
      <p className="font-semibold text-muted-foreground">{type}</p>
      {recipe ? (
        <div className="mt-1 flex gap-3">
          <div className="relative h-14 w-14 overflow-hidden rounded-md">
            <Image
              src={recipe.imageUrl}
              alt={recipe.name}
              fill
              className="object-cover"
              data-ai-hint={recipe.imageHint}
            />
          </div>
          <div>
            <p className="font-semibold">{recipe.name}</p>
            <p className="text-sm text-muted-foreground">{recipe.prepTime} prep</p>
          </div>
        </div>
      ) : (
        <Button variant="ghost" size="sm" className="mt-1 -ml-2 text-primary">
          <PlusCircle className="mr-2 size-4" />
          Add Meal
        </Button>
      )}
    </div>
  </div>
);

export default function DashboardPage() {
  const { weeklyPlan } = useApp();

  return (
    <div className="flex flex-1 flex-col">
      <AppHeader title="Dashboard" />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {DAYS_OF_WEEK.map((day) => (
            <Card key={day} className="flex flex-col">
              <CardHeader>
                <CardTitle className="text-xl">{day}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 space-y-4">
                {MEAL_TYPES.map((type, index) => (
                  <div key={type}>
                    <MealSlot type={type} recipe={weeklyPlan[day][type]} />
                    {index < MEAL_TYPES.length -1 && <div className="border-b pt-4"></div>}
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
