'use client';

import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { Recipe, WeeklyPlan, Day, MealType } from '@/lib/types';
import { DUMMY_RECIPES, INITIAL_WEEKLY_PLAN } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

interface AppContextType {
  recipes: Recipe[];
  addRecipe: (recipe: Omit<Recipe, 'id'>) => void;
  weeklyPlan: WeeklyPlan;
  setMeal: (day: Day, type: MealType, recipe: Recipe | null) => void;
  getRecipeById: (id: string) => Recipe | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [recipes, setRecipes] = useState<Recipe[]>(DUMMY_RECIPES);
  const [weeklyPlan, setWeeklyPlan] = useState<WeeklyPlan>(INITIAL_WEEKLY_PLAN);
  const { toast } = useToast();

  const addRecipe = useCallback((recipeData: Omit<Recipe, 'id'>) => {
    const newRecipe: Recipe = {
      ...recipeData,
      id: new Date().getTime().toString(),
    };
    setRecipes(prev => [newRecipe, ...prev]);
    toast({
      title: "Recipe Added!",
      description: `${newRecipe.name} has been added to your collection.`,
    })
  }, [toast]);

  const setMeal = useCallback((day: Day, type: MealType, recipe: Recipe | null) => {
    setWeeklyPlan(prev => {
      const newPlan = { ...prev };
      newPlan[day] = { ...newPlan[day], [type]: recipe };
      return newPlan;
    });
  }, []);

  const getRecipeById = useCallback((id: string) => {
    return recipes.find(r => r.id === id);
  }, [recipes]);


  return (
    <AppContext.Provider value={{ recipes, addRecipe, weeklyPlan, setMeal, getRecipeById }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
