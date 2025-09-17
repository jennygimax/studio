'use client';

import { useEffect, useState } from 'react';
import { useParams, notFound } from 'next/navigation';
import Image from 'next/image';
import { useApp } from '@/context/app-provider';
import { Recipe } from '@/lib/types';
import { AppHeader } from '@/components/app-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Clock, Star, Users } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { RecipeCard } from '@/components/recipe-card';
import Link from 'next/link';

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`size-5 ${
          i < Math.round(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground/30'
        }`}
      />
    ))}
    <span className="ml-2 text-sm text-muted-foreground">({rating.toFixed(1)})</span>
  </div>
);

export default function RecipeDetailPage() {
  const { id } = useParams();
  const { getRecipeById, recipes } = useApp();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [relatedRecipes, setRelatedRecipes] = useState<Recipe[]>([]);

  useEffect(() => {
    if (typeof id === 'string') {
      const foundRecipe = getRecipeById(id);
      if (foundRecipe) {
        setRecipe(foundRecipe);
        const related = recipes.filter(
          (r) =>
            r.id !== foundRecipe.id &&
            r.tags.some((tag) => foundRecipe.tags.includes(tag))
        ).slice(0, 3);
        setRelatedRecipes(related);
      }
    }
  }, [id, getRecipeById, recipes]);

  if (!recipe) {
    // Wait for the recipe to be loaded client-side.
    // A full page loading spinner could be added here.
    return (
      <div className="flex flex-1 flex-col">
        <AppHeader title="Loading Recipe..." />
        <main className="flex-1 p-4 md:p-6 lg:p-8 flex items-center justify-center">
            <p>Loading...</p>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col">
      <AppHeader title={recipe.name}>
        <Button asChild variant="outline">
          <Link href="/recipes">
            <ArrowLeft className="mr-2 size-4" />
            Back to Recipes
          </Link>
        </Button>
      </AppHeader>
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="max-w-6xl mx-auto grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <Card>
              <CardHeader className="p-0">
                <div className="relative aspect-video">
                  <Image
                    src={recipe.imageUrl}
                    alt={recipe.name}
                    fill
                    className="object-cover rounded-t-lg"
                    data-ai-hint={recipe.imageHint}
                  />
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="text-3xl mb-2">{recipe.name}</CardTitle>
                <div className="flex items-center gap-6 text-muted-foreground mb-4">
                  <div className="flex items-center gap-2">
                    <Clock className="size-5" />
                    <span>Prep: {recipe.prepTime}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="size-5" />
                    <span>Cook: {recipe.cookTime}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="size-5" />
                    <span>{recipe.cuisine}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {recipe.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
                
                <Separator />

                <div className="grid md:grid-cols-3 gap-6 mt-6">
                    <div className="md:col-span-1">
                        <h3 className="font-semibold text-xl mb-4">Ingredients</h3>
                        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                            {recipe.ingredients.map((item, i) => <li key={i}>{item}</li>)}
                        </ul>
                    </div>
                    <div className="md:col-span-2">
                        <h3 className="font-semibold text-xl mb-4">Instructions</h3>
                        <ol className="list-decimal list-inside space-y-3">
                            {recipe.instructions.map((step, i) => <li key={i}>{step}</li>)}
                        </ol>
                    </div>
                </div>
              </CardContent>
            </Card>

            {recipe.videoUrl && (
              <Card>
                <CardHeader>
                  <CardTitle>Watch Recipe Video</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative aspect-video">
                    <iframe
                      src={recipe.videoUrl}
                      title={`${recipe.name} video`}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute top-0 left-0 w-full h-full rounded-lg"
                    ></iframe>
                  </div>
                </CardContent>
              </Card>
            )}

          </div>

          <div className="lg:col-span-1 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Reviews & Comments</CardTitle>
                <div className="flex items-center justify-between mt-2">
                    <StarRating rating={recipe.rating} />
                    <Button variant="outline">Leave a Review</Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {recipe.comments.length > 0 ? (
                  recipe.comments.map((comment) => (
                    <div key={comment.id} className="flex items-start gap-4">
                      <Avatar>
                        <AvatarImage src={comment.avatarUrl} alt={comment.author} />
                        <AvatarFallback>{comment.author.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{comment.author}</p>
                        <p className="text-sm text-muted-foreground">{comment.text}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">No comments yet.</p>
                )}
                <Separator />
                 <div>
                    <h4 className="font-semibold mb-2">Add Your Comment</h4>
                    <Textarea placeholder="Share your thoughts..." className="mb-2" />
                    <Button>Submit</Button>
                </div>
              </CardContent>
            </Card>

            {relatedRecipes.length > 0 && (
                 <Card>
                    <CardHeader>
                        <CardTitle>Related Recipes</CardTitle>
                        <CardDescription>You might also like these recipes.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {relatedRecipes.map(relatedRecipe => (
                             <Link key={relatedRecipe.id} href={`/recipes/${relatedRecipe.id}`} className="block transition-transform hover:scale-105">
                                <div className="flex items-center gap-4">
                                <div className="relative h-16 w-16 overflow-hidden rounded-md">
                                    <Image
                                    src={relatedRecipe.imageUrl}
                                    alt={relatedRecipe.name}
                                    fill
                                    className="object-cover"
                                    data-ai-hint={relatedRecipe.imageHint}
                                    />
                                </div>
                                <div>
                                    <h4 className="font-semibold">{relatedRecipe.name}</h4>
                                    <p className="text-sm text-muted-foreground">{relatedRecipe.cuisine}</p>
                                </div>
                                </div>
                            </Link>
                        ))}
                    </CardContent>
                </Card>
            )}

          </div>
        </div>
      </main>
    </div>
  );
}
