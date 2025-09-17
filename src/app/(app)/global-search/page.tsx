'use client';

import { useState } from 'react';
import { AppHeader } from '@/components/app-header';
import { RecipeCard } from '@/components/recipe-card';
import { useApp } from '@/context/app-provider';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Recipe } from '@/lib/types';

export default function GlobalSearchPage() {
  const { recipes } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredRecipes, setFilteredRecipes] = useState<Recipe[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = () => {
    if (!searchTerm.trim()) {
      setFilteredRecipes([]);
      setHasSearched(true);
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
    setHasSearched(true);
  };
  
  const handleTagClick = (tag: string) => {
    setSearchTerm(tag);
    // Automatically search when a tag is clicked
    const lowercasedTerm = tag.toLowerCase();
    const results = recipes.filter(
      (recipe) =>
        recipe.name.toLowerCase().includes(lowercasedTerm) ||
        recipe.cuisine.toLowerCase().includes(lowercasedTerm) ||
        recipe.tags.some((t) => t.toLowerCase().includes(lowercasedTerm)) ||
        recipe.ingredients.some((ingredient) => ingredient.toLowerCase().includes(lowercasedTerm))
    );
    setFilteredRecipes(results);
    setHasSearched(true);
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleSearch();
  };

  return (
    <div className="flex flex-1 flex-col">
      <AppHeader title="Global Search" />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <form onSubmit={handleFormSubmit} className="mb-6 max-w-xl mx-auto flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
            <Input
              placeholder="Search recipes, ingredients, tags..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button type="submit">Search</Button>
        </form>

        {hasSearched ? (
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
        ) : (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-20 text-center">
            <h3 className="text-xl font-semibold">Search Across Your App</h3>
            <p className="mt-2 text-muted-foreground">
              Find recipes by name, ingredients, cuisine, or tags.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
