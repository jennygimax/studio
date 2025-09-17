import { Recipe, WeeklyPlan, DAYS_OF_WEEK, MEAL_TYPES, Player } from './types';

export const DUMMY_RECIPES: Recipe[] = [
  {
    id: '1',
    name: 'Classic Chicken Salad',
    imageUrl: 'https://picsum.photos/seed/chicken-salad/600/400',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    imageHint: 'chicken salad',
    prepTime: '15 mins',
    cookTime: '20 mins',
    ingredients: ['2 cups cooked chicken, shredded', '1/2 cup mayonnaise', '1/4 cup chopped celery', '2 tbsp chopped red onion', 'Salt and pepper to taste'],
    instructions: ['In a medium bowl, combine all ingredients.', 'Mix well until everything is evenly coated.', 'Serve on bread, crackers, or a bed of lettuce.'],
    cuisine: 'American',
    tags: ['Quick', 'Lunch'],
    rating: 4.5,
    comments: [
      { id: 'c1', author: 'Jane Doe', text: 'So easy and delicious!', avatarUrl: 'https://picsum.photos/seed/c1/40/40' },
      { id: 'c2', author: 'John Smith', text: 'My go-to lunch recipe.', avatarUrl: 'https://picsum.photos/seed/c2/40/40' },
    ],
  },
  {
    id: '2',
    name: 'Spaghetti Bolognese',
    imageUrl: 'https://picsum.photos/seed/spaghetti-bolognese/600/400',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    imageHint: 'spaghetti bolognese',
    prepTime: '10 mins',
    cookTime: '1 hr',
    ingredients: ['1 lb ground beef', '1 onion, chopped', '2 cloves garlic, minced', '1 (28 ounce) can crushed tomatoes', '1 (6 ounce) can tomato paste', '1/2 cup red wine', '1 tsp dried oregano', '1 lb spaghetti'],
    instructions: ['Brown beef, onion, and garlic in a large pot.', 'Stir in tomatoes, tomato paste, wine, and oregano. Simmer for 1 hour.', 'Cook spaghetti according to package directions. Serve sauce over spaghetti.'],
    cuisine: 'Italian',
    tags: ['Dinner', 'Family Favorite'],
    rating: 5,
    comments: [
      { id: 'c3', author: 'Emily White', text: 'A true classic. The family loved it.', avatarUrl: 'https://picsum.photos/seed/c3/40/40' },
    ],
  },
  {
    id: '3',
    name: 'Blueberry Pancakes',
    imageUrl: 'https://picsum.photos/seed/blueberry-pancakes/600/400',
    imageHint: 'pancakes berries',
    prepTime: '10 mins',
    cookTime: '15 mins',
    ingredients: ['1 1/2 cups all-purpose flour', '2 tbsp sugar', '2 tsp baking powder', '1/2 tsp salt', '1 1/4 cups milk', '1 egg', '2 tbsp melted butter', '1 cup fresh blueberries'],
    instructions: ['Whisk together dry ingredients.', 'In a separate bowl, whisk together milk, egg, and butter.', 'Pour wet ingredients into dry and stir until just combined. Fold in blueberries.', 'Cook on a hot griddle until golden brown.'],
    cuisine: 'American',
    tags: ['Breakfast', 'Weekend'],
    rating: 4.8,
    comments: [],
  },
    {
    id: '4',
    name: 'Hearty Vegetable Soup',
    imageUrl: 'https://picsum.photos/seed/vegetable-soup/600/400',
    imageHint: 'vegetable soup',
    prepTime: '20 mins',
    cookTime: '45 mins',
    ingredients: ['1 tbsp olive oil', '2 carrots, chopped', '2 celery stalks, chopped', '1 onion, chopped', '4 cups vegetable broth', '1 (14.5 ounce) can diced tomatoes', '1 cup corn', '1 cup green beans', '1 tsp dried thyme'],
    instructions: ['Heat olive oil in a large pot. Sauté carrots, celery, and onion until softened.', 'Add broth, tomatoes, and thyme. Bring to a boil.', 'Reduce heat and simmer for 30 minutes. Add corn and green beans and cook for another 10 minutes.'],
    cuisine: 'International',
    tags: ['Vegetarian', 'Soup', 'Dinner'],
    rating: 4.2,
    comments: [],
  },
  {
    id: '5',
    name: 'Grilled Salmon & Asparagus',
    imageUrl: 'https://picsum.photos/seed/grilled-salmon/600/400',
    imageHint: 'grilled salmon',
    prepTime: '10 mins',
    cookTime: '15 mins',
    ingredients: ['2 salmon fillets', '1 bunch asparagus', '1 tbsp olive oil', '1 lemon', 'Salt and pepper to taste'],
    instructions: ['Preheat grill to medium-high.', 'Toss asparagus with olive oil, salt, and pepper.', 'Season salmon with salt, pepper, and lemon juice.', 'Grill salmon for 6-8 minutes per side. Grill asparagus for 5-7 minutes.', 'Serve immediately with lemon wedges.'],
    cuisine: 'Healthy',
    tags: ['Quick', 'Dinner', 'Low-Carb'],
    rating: 4.9,
    comments: [],
  },
  {
    id: '6',
    name: 'Avocado Toast with Egg',
    imageUrl: 'https://picsum.photos/seed/avocado-toast/600/400',
    imageHint: 'scrambled eggs',
    prepTime: '5 mins',
    cookTime: '5 mins',
    ingredients: ['2 slices whole wheat bread', '1 avocado', '2 eggs', 'Red pepper flakes', 'Salt and pepper'],
    instructions: ['Toast the bread slices to your liking.', 'While bread is toasting, mash the avocado in a small bowl.', 'Cook eggs as desired (scrambled, fried, or poached).', 'Spread mashed avocado on toast. Top with eggs, and sprinkle with red pepper flakes, salt, and pepper.'],
    cuisine: 'Healthy',
    tags: ['Breakfast', 'Quick', 'Vegetarian'],
    rating: 4.6,
    comments: [],
  }
];

export const INITIAL_WEEKLY_PLAN: WeeklyPlan = DAYS_OF_WEEK.reduce((acc, day) => {
  acc[day] = MEAL_TYPES.reduce((mealAcc, type) => {
    mealAcc[type] = null;
    return mealAcc;
  }, {} as Record<MealType, Recipe | null>);
  return acc;
}, {} as WeeklyPlan);

export const INITIAL_PLAYERS: Player[] = [
    { id: '1', name: 'Alice', score: 2, avatar: 'https://picsum.photos/seed/p1/40/40', favoriteFood: 'Pizza' },
    { id: '2', name: 'Bob', score: 1, avatar: 'https://picsum.photos/seed/p2/40/40', favoriteFood: 'Burgers' },
    { id: '3', name: 'Charlie', score: 3, avatar: 'https://picsum.photos/seed/p3/40/40', favoriteFood: 'Tacos' },
    { id: '4', name: 'Diana', score: 1, avatar: 'https://picsum.photos/seed/p4/40/40', favoriteFood: 'Sushi' },
];

// Populate with some initial meals for demo
INITIAL_WEEKLY_PLAN.Monday.Breakfast = DUMMY_RECIPES.find(r => r.id === '6') || null;
INITIAL_WEEKLY_PLAN.Monday.Lunch = DUMMY_RECIPES.find(r => r.id === '1') || null;
INITIAL_WEEKLY_PLAN.Wednesday.Dinner = DUMMY_RECIPES.find(r => r.id === '2') || null;
INITIAL_WEEKLY_PLAN.Friday.Dinner = DUMMY_RECIPES.find(r => r.id === '5') || null;
INITIAL_WEEKLY_PLAN.Sunday.Breakfast = DUMMY_RECIPES.find(r => r.id === '3') || null;
