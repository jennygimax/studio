export type Comment = {
  id: string;
  author: string;
  text: string;
  avatarUrl: string;
};

export type Player = {
  id: string;
  name: string;
  favoriteFood: string;
  score: number;
  avatar: string;
};

export type Recipe = {
  id: string;
  name: string;
  imageUrl: string;
  videoUrl?: string;
  imageHint: string;
  prepTime: string;
  cookTime: string;
  ingredients: string[];
  instructions: string[];
  cuisine: string;
  tags: string[];
  rating: number;
  comments: Comment[];
};

export const MEAL_TYPES = ['Breakfast', 'Lunch', 'Dinner'] as const;
export type MealType = typeof MEAL_TYPES[number];

export const DAYS_OF_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;
export type Day = typeof DAYS_OF_WEEK[number];

export type WeeklyPlan = Record<Day, Record<MealType, Recipe | null>>;
