export type FoodPairing = {
  item: string;
  pairsWith: string[];
};

export const foodPairings: FoodPairing[] = [
  {
    item: 'Tomato',
    pairsWith: ['Basil', 'Mozzarella', 'Olive Oil', 'Garlic', 'Onion', 'Balsamic Vinegar'],
  },
  {
    item: 'Avocado',
    pairsWith: ['Lime', 'Cilantro', 'Onion', 'Tomato', 'Salt', 'Egg'],
  },
  {
    item: 'Chicken',
    pairsWith: ['Rosemary', 'Thyme', 'Lemon', 'Garlic', 'Mushrooms', 'Bacon'],
  },
  {
    item: 'Beef',
    pairsWith: ['Potatoes', 'Carrots', 'Onions', 'Garlic', 'Red Wine', 'Thyme', 'Horseradish'],
  },
  {
    item: 'Salmon',
    pairsWith: ['Dill', 'Lemon', 'Asparagus', 'Cream Cheese', 'Capers'],
  },
  {
    item: 'Apple',
    pairsWith: ['Cinnamon', 'Cheddar Cheese', 'Pork', 'Walnuts', 'Caramel'],
  },
  {
    item: 'Chocolate',
    pairsWith: ['Peanut Butter', 'Raspberry', 'Orange', 'Caramel', 'Coffee', 'Chili'],
  },
  {
    item: 'Strawberry',
    pairsWith: ['Balsamic Vinegar', 'Cream', 'Rhubarb', 'Mint', 'Chocolate'],
  },
  {
    item: 'Mushroom',
    pairsWith: ['Garlic', 'Thyme', 'Butter', 'Onion', 'Beef', 'Bacon'],
  },
  {
    item: 'Cheese',
    pairsWith: ['Grapes', 'Apple', 'Walnuts', 'Bread', 'Wine'],
  },
];
