import Image from "next/image";
import Link from "next/link";
import { Clock, Star, Tag } from "lucide-react";
import { Recipe } from "@/lib/types";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type RecipeCardProps = {
  recipe: Recipe;
  onTagClick?: (tag: string) => void;
};

export function RecipeCard({ recipe, onTagClick }: RecipeCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
      <Link href={`/recipes/${recipe.id}`} className="flex flex-col flex-1">
        <CardHeader className="p-0">
          <div className="relative aspect-video">
            <Image
              src={recipe.imageUrl}
              alt={recipe.name}
              fill
              className="object-cover"
              data-ai-hint={recipe.imageHint}
            />
            <div className="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-black/50 px-2 py-1 text-xs font-bold text-white">
              <Star className="size-4 fill-yellow-400 text-yellow-400" />
              <span>{recipe.rating.toFixed(1)}</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex-1 p-4">
          <CardTitle className="mb-2 text-lg font-bold">{recipe.name}</CardTitle>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="size-4" />
              <span>{recipe.prepTime}</span>
            </div>
            <div className="flex items-center gap-1">
              <Tag className="size-4" />
              <span>{recipe.cuisine}</span>
            </div>
          </div>
        </CardContent>
      </Link>
      <CardFooter className="p-4 pt-0">
        <div className="flex flex-wrap gap-2">
          {recipe.tags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className={onTagClick ? "cursor-pointer hover:bg-primary/20" : ""}
              onClick={(e) => {
                e.stopPropagation();
                onTagClick?.(tag);
              }}
            >
              {tag}
            </Badge>
          ))}
        </div>
      </CardFooter>
    </Card>
  );
}
