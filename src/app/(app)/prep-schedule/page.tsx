'use client';

import Image from 'next/image';
import { AppHeader } from '@/components/app-header';
import { useApp } from '@/context/app-provider';
import { DAYS_OF_WEEK, MEAL_TYPES, Recipe, Comment } from '@/lib/types';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Clock, Star } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const StarRating = ({ rating }: { rating: number }) => {
  return (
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
};

const CommentItem = ({ comment }: { comment: Comment }) => (
    <div className="flex items-start gap-4">
      <Avatar>
        <AvatarImage src={comment.avatarUrl} alt={comment.author} />
        <AvatarFallback>{comment.author.charAt(0)}</AvatarFallback>
      </Avatar>
      <div>
        <p className="font-semibold">{comment.author}</p>
        <p className="text-sm text-muted-foreground">{comment.text}</p>
      </div>
    </div>
  );

const RecipeDetails = ({ recipe }: { recipe: Recipe }) => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-1">
        <div className="relative aspect-video overflow-hidden rounded-lg">
          <Image src={recipe.imageUrl} alt={recipe.name} fill className="object-cover" data-ai-hint={recipe.imageHint} />
        </div>
      </div>
      <div className="md:col-span-2">
        <h4 className="font-semibold mb-2">Ingredients</h4>
        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground mb-4">
          {recipe.ingredients.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
        <h4 className="font-semibold mb-2">Instructions</h4>
        <ol className="list-decimal list-inside space-y-2 text-sm">
          {recipe.instructions.map((step, i) => <li key={i}>{step}</li>)}
        </ol>
      </div>
    </div>
    
    <Separator />

    <div>
      <h4 className="font-semibold text-lg mb-4">Reviews & Comments</h4>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <StarRating rating={recipe.rating} />
        <Button variant="outline">Leave a Review</Button>
      </div>

      <div className="space-y-6">
        {recipe.comments.length > 0 ? (
          recipe.comments.map(comment => <CommentItem key={comment.id} comment={comment} />)
        ) : (
          <p className="text-sm text-muted-foreground text-center py-4">No comments yet. Be the first to leave a review!</p>
        )}
      </div>

      <div className="mt-6">
        <h5 className="font-semibold mb-2">Add your comment</h5>
        <Textarea placeholder="Share your thoughts on this recipe..." className="mb-2" />
        <Button>Submit Comment</Button>
      </div>
    </div>
  </div>
);

export default function PrepSchedulePage() {
  const { weeklyPlan } = useApp();

  const scheduledDays = DAYS_OF_WEEK.filter(day => 
    MEAL_TYPES.some(type => weeklyPlan[day][type] !== null)
  );

  return (
    <div className="flex flex-1 flex-col">
      <AppHeader title="Prep Schedule" />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <Card className="max-w-4xl mx-auto">
          <CardContent className="p-6">
            {scheduledDays.length > 0 ? (
              <Accordion type="single" collapsible className="w-full">
                {scheduledDays.map(day => (
                  <AccordionItem value={day} key={day}>
                    <AccordionTrigger className="text-xl font-semibold">{day}</AccordionTrigger>
                    <AccordionContent className="space-y-6 pt-4">
                      {MEAL_TYPES.map(type => {
                        const recipe = weeklyPlan[day][type];
                        if (!recipe) return null;
                        return (
                          <div key={type}>
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-lg font-semibold mb-2 text-baby-pink">{type}: {recipe.name}</h3>
                                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                                    <span className="flex items-center gap-1"><Clock className="size-4" /> Prep: {recipe.prepTime}</span>
                                    <span className="flex items-center gap-1"><Clock className="size-4" /> Cook: {recipe.cookTime}</span>
                                    </div>
                                </div>
                                <StarRating rating={recipe.rating} />
                            </div>
                            <RecipeDetails recipe={recipe} />
                          </div>
                        );
                      })}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-20 text-center">
                <h3 className="text-xl font-semibold">No Meals Scheduled</h3>
                <p className="mt-2 text-muted-foreground">
                  Your prep schedule is empty. Add meals on the dashboard to see them here.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
