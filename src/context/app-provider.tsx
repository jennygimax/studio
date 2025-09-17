'use client';

import React, { createContext, useContext, useState, ReactNode, useCallback, useEffect } from 'react';
import { Recipe, WeeklyPlan, Day, MealType, Player } from '@/lib/types';
import { DUMMY_RECIPES, INITIAL_WEEKLY_PLAN, INITIAL_PLAYERS } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

interface AppContextType {
  recipes: Recipe[];
  addRecipe: (recipe: Omit<Recipe, 'id'>) => void;
  weeklyPlan: WeeklyPlan;
  setMeal: (day: Day, type: MealType, recipe: Recipe | null) => void;
  getRecipeById: (id: string) => Recipe | undefined;
  players: Player[];
  addPlayer: (player: Omit<Player, 'id' | 'score' | 'avatar'>) => void;
  updatePlayerScore: (playerId: string, score: number) => void;
  time: number;
  isActive: boolean;
  toggleTimer: () => void;
  resetTimer: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [recipes, setRecipes] = useState<Recipe[]>(DUMMY_RECIPES);
  const [weeklyPlan, setWeeklyPlan] = useState<WeeklyPlan>(INITIAL_WEEKLY_PLAN);
  const [players, setPlayers] = useState<Player[]>(INITIAL_PLAYERS);
  const [time, setTime] = useState(300); // 5 minutes in seconds
  const [isActive, setIsActive] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && time > 0) {
      interval = setInterval(() => {
        setTime((time) => time - 1);
      }, 1000);
    } else if (time === 0) {
      setIsActive(false);
    }
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isActive, time]);

  const toggleTimer = useCallback(() => {
    setIsActive(!isActive);
  }, [isActive]);

  const resetTimer = useCallback(() => {
    setIsActive(false);
    setTime(300);
  }, []);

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

  const addPlayer = useCallback((playerData: Omit<Player, 'id' | 'score' | 'avatar'>) => {
    const newPlayer: Player = {
      ...playerData,
      id: new Date().getTime().toString(),
      score: 0,
      avatar: `https://picsum.photos/seed/${new Date().getTime()}/40/40`
    };
    setPlayers(prev => [...prev, newPlayer]);
    toast({
      title: "Player Added!",
      description: `${newPlayer.name} has joined the game.`,
    })
  }, [toast]);
  
  const updatePlayerScore = useCallback((playerId: string, score: number) => {
    setPlayers(prev => prev.map(p => p.id === playerId ? { ...p, score } : p));
  }, []);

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
    <AppContext.Provider value={{ 
        recipes, addRecipe, weeklyPlan, setMeal, getRecipeById, 
        players, addPlayer, updatePlayerScore,
        time, isActive, toggleTimer, resetTimer
    }}>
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
