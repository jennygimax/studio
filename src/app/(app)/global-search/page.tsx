'use client';

import { useState, useEffect } from 'react';
import { AppHeader } from '@/components/app-header';
import { RecipeCard } from '@/components/recipe-card';
import { useApp } from '@/context/app-provider';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Recipe } from '@/lib/types';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

export default function GlobalSearchPage() {
  const { recipes } = useApp();
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const [searchTerm, setSearchTerm] = useState(query);
  const [filteredRecipes, setFilteredRecipes] = useState<Recipe[]>([]);

  useEffect(() => {
    setSearchTerm(query);
  }, [query]);

  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredRecipes([]);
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
            <p className="text-muted-foreground">
                Showing results for: <span className="font-semibold text-foreground">"{searchTerm}"</span>
            </p>
        </div>

        {filteredRecipes.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} onTagClick={(tag) => {
                  const params = new URLSearchParams();
                  params.set('q', tag);
                  // Quick navigation would be better here, but for now this works.
                  window.location.href = `/global-search?${params.toString()}`;
              }} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-20 text-center">
            <h3 className="text-xl font-semibold">No Results Found</h3>
            <p className="mt-2 text-muted-foreground">
              Your search for "{searchTerm}" did not return any recipes.
            </p>
            <Button asChild variant="link" className="mt-4">
              <Link href="/recipes">Browse All Recipes</Link>
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
