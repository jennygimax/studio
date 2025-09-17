'use client';

import { useState, useEffect } from 'react';
import { AppHeader } from '@/components/app-header';
import { RecipeCard } from '@/components/recipe-card';
import { useApp } from '@/context/app-provider';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Recipe } from '@/lib/types';

export default function GlobalSearchPage() {
  const { recipes } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredRecipes, setFilteredRecipes] = useState<Recipe[]>(recipes);

  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredRecipes(recipes);
      return;
    }

    const lowercasedTerm = searchTerm.toLowerCase();
    const results = recipes.filter(
      (recipe) =>
        recipe.name.toLowerCase().includes(lowercasedTerm) ||
        recipe.cuisine.toLowerCase().includes(lowercasedTerm) ||
        recipe.tags.some((tag) => tag.toLowerCase().includes(lowercasedTerm)) ||
        recipe.ingredients.some((ingredient) => ingredient.toLowerCase().includes(lowercasedTerm))
    );
    setFilteredRecipes(results);
  }, [searchTerm, recipes]);
  
  const handleTagClick = (tag: string) => {
    setSearchTerm(tag);
  };

  return (
    <div className="flex flex-1 flex-col">
      <AppHeader title="Global Search" />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="mb-6 max-w-xl mx-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
            <Input
              placeholder="Search recipes, ingredients, tags..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {searchTerm.trim() === '' ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredRecipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} onTagClick={handleTagClick} />
              ))}
          </div>
        ) : (
          filteredRecipes.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredRecipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} onTagClick={handleTagClick} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-20 text-center">
              <h3 className="text-xl font-semibold">No Results Found</h3>
              <p className="mt-2 text-muted-foreground">
                Your search for "{searchTerm}" did not return any recipes.
              </p>
            </div>
          )
        )}
      </main>
    </div>
  );
}
