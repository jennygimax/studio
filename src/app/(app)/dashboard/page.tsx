'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { AppHeader } from '@/components/app-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/app-provider';
import { DAYS_OF_WEEK, MEAL_TYPES, MealType, Recipe } from '@/lib/types';
import { PlusCircle, Utensils, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const MealSlot = ({ type, recipe }: { type: MealType; recipe: Recipe | null }) => (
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
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  const filteredDays = useMemo(() => {
    return DAYS_OF_WEEK.filter(day => {
      const hasMeals = MEAL_TYPES.some(type => weeklyPlan[day][type]);
      const matchesSearch = day.toLowerCase().includes(searchTerm.toLowerCase());

      if (!matchesSearch) return false;

      switch (filter) {
        case 'with-meals':
          return hasMeals;
        case 'empty':
          return !hasMeals;
        case 'all':
        default:
          return true;
      }
    });
  }, [weeklyPlan, searchTerm, filter]);

  return (
    <div className="flex flex-1 flex-col">
      <AppHeader title="Dashboard" />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
            <Input
              placeholder="Search days..."
              className="pl-10"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-4">
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter days" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Days</SelectItem>
                <SelectItem value="with-meals">With Meals</SelectItem>
                <SelectItem value="empty">Empty</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {filteredDays.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredDays.map(day => (
              <Card key={day} className="flex flex-col">
                <CardHeader>
                  <CardTitle className="text-xl">{day}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 space-y-4">
                  {MEAL_TYPES.map((type, index) => (
                    <div key={type}>
                      <MealSlot type={type} recipe={weeklyPlan[day][type]} />
                      {index < MEAL_TYPES.length - 1 && <div className="border-b pt-4"></div>}
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-20 text-center">
            <h3 className="text-xl font-semibold">No Days Found</h3>
            <p className="mt-2 text-muted-foreground">
              Try adjusting your search or filter criteria.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
