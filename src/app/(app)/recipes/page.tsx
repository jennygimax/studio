'use client';

import { useState } from 'react';
import { AppHeader } from '@/components/app-header';
import { RecipeCard } from '@/components/recipe-card';
import { useApp } from '@/context/app-provider';
import { Input } from '@/components/ui/input';
import { AddRecipeDialog } from '@/components/add-recipe-dialog';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function RecipesPage() {
  const { recipes } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  const handleTagClick = (tag: string) => {
    setSearchTerm(tag);
  };
  
  const clearSearch = () => {
    setSearchTerm('');
  };

  const filteredRecipes = searchTerm
    ? recipes.filter(
        (recipe) =>
          recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          recipe.cuisine.toLowerCase().includes(searchTerm.toLowerCase()) ||
          recipe.tags.some((tag) =>
            tag.toLowerCase().includes(searchTerm.toLowerCase())
          )
      )
    : recipes;

  return (
    <div className="flex flex-1 flex-col">
      <AppHeader title="My Recipes">
        <AddRecipeDialog />
      </AppHeader>
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="mb-6 max-w-sm relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
          <Input 
            placeholder="Search by name, cuisine, or tag..." 
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {searchTerm && (
            <div className="mb-4 flex items-center gap-2">
              <p className="text-sm text-muted-foreground">
                Showing results for: "{searchTerm}"
              </p>
              <Button variant="outline" size="sm" onClick={clearSearch}>
                Clear
              </Button>
            </div>
        )}

        {filteredRecipes.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredRecipes.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} onTagClick={handleTagClick}/>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-20 text-center">
            <h3 className="text-xl font-semibold">No Recipes Found</h3>
            <p className="mt-2 text-muted-foreground">
              {searchTerm ? "Try a different search term." : "Click 'Add Recipe' to get started!"}
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
