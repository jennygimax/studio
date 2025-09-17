'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { AppHeader } from '@/components/app-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/app-provider';
import { DAYS_OF_WEEK, MEAL_TYPES, MealType, Recipe } from '@/lib/types';
import { PlusCircle, Utensils, List, LayoutGrid } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { FeaturedFacts } from '@/components/featured-facts';

const MealSlot = ({
  type,
  recipe,
  view,
}: {
  type: MealType;
  recipe: Recipe | null;
  view: 'grid' | 'list';
}) => {
  const isList = view === 'list';
  return (
    <div className={cn('flex items-start gap-4', !isList && 'pt-4')}>
      <div className="bg-accent rounded-full p-2">
        <Utensils className="size-5 text-accent-foreground" />
      </div>
      <div className={cn('flex-1', isList && 'flex items-center justify-between')}>
        <div className={cn(isList && 'flex-1')}>
          <p className={cn('font-semibold text-muted-foreground', isList && 'w-24')}>{type}</p>
          {recipe ? (
            <div className={cn('mt-1 flex gap-3', isList && 'items-center')}>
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
            <p className={cn('mt-2 text-sm text-muted-foreground', isList && 'mt-0')}>No meal planned</p>
          )}
        </div>
        <Button variant="ghost" size="sm" className={cn('-ml-2 text-primary', isList ? 'h-8' : 'mt-1')}>
          <PlusCircle className="mr-2 size-4" />
          Add Meal
        </Button>
      </div>
    </div>
  );
};

export default function DashboardPage() {
  const { weeklyPlan } = useApp();
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [filter, setFilter] = useState('all');

  const filteredDays = useMemo(() => {
    return DAYS_OF_WEEK.filter(day => {
      const hasMeals = MEAL_TYPES.some(type => weeklyPlan[day][type]);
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
  }, [weeklyPlan, filter]);

  return (
    <div className="flex flex-1 flex-col">
      <AppHeader title="Dashboard" />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="mb-8">
            <FeaturedFacts />
        </div>

        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant={view === 'grid' ? 'secondary' : 'ghost'}
              size="icon"
              onClick={() => setView('grid')}
            >
              <LayoutGrid className="size-5" />
            </Button>
            <Button
              variant={view === 'list' ? 'secondary' : 'ghost'}
              size="icon"
              onClick={() => setView('list')}
            >
              <List className="size-5" />
            </Button>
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
          <div
            className={cn(
              'gap-6',
              view === 'grid'
                ? 'grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                : 'space-y-6'
            )}
          >
            {filteredDays.map(day => (
              <Card key={day} className="flex flex-col">
                <CardHeader>
                  <CardTitle className="text-xl">{day}</CardTitle>
                </CardHeader>
                <CardContent
                  className={cn(
                    'flex-1',
                    view === 'grid' ? 'space-y-4' : 'space-y-6'
                  )}
                >
                  {MEAL_TYPES.map((type, index) => (
                    <div key={type}>
                      <MealSlot type={type} recipe={weeklyPlan[day][type]} view={view} />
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
              Try adjusting your filter criteria.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
