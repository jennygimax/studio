'use client';

import { useMemo } from 'react';
import { AppHeader } from '@/components/app-header';
import { useApp } from '@/context/app-provider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Printer } from 'lucide-react';

export default function GroceryListPage() {
  const { weeklyPlan } = useApp();

  const groceryList = useMemo(() => {
    const ingredients = new Set<string>();
    Object.values(weeklyPlan).forEach(day => {
      Object.values(day).forEach(meal => {
        if (meal) {
          meal.ingredients.forEach(ingredient => {
            ingredients.add(ingredient);
          });
        }
      });
    });
    return Array.from(ingredients);
  }, [weeklyPlan]);

  const handlePrint = () => {
    window.print();
  };
  
  return (
    <div className="flex flex-1 flex-col">
      <AppHeader title="Grocery List">
        <Button variant="outline" onClick={handlePrint}>
          <Printer className="mr-2 size-4" />
          Print List
        </Button>
      </AppHeader>
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Your Weekly Shopping List</CardTitle>
          </CardHeader>
          <CardContent>
            {groceryList.length > 0 ? (
              <div className="space-y-4">
                {groceryList.map((item, index) => (
                  <div key={index} className="flex items-center space-x-3 rounded-md bg-muted/40 p-3">
                    <Checkbox id={`item-${index}`} />
                    <label
                      htmlFor={`item-${index}`}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      {item}
                    </label>
                  </div>
                ))}
              </div>
            ) : (
             <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-20 text-center">
                <h3 className="text-xl font-semibold">Your List is Empty</h3>
                <p className="mt-2 text-muted-foreground">
                  Add some meals to your dashboard to generate a grocery list.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
