import { AppHeader } from '@/components/app-header';
import { RecipeSuggester } from '@/components/ai/recipe-suggester';
import { RecipeIdeaGenerator } from '@/components/ai/recipe-idea-generator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function AiHelperPage() {
  return (
    <div className="flex flex-1 flex-col">
      <AppHeader title="AI Helper" />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="max-w-4xl mx-auto">
          <Tabs defaultValue="suggester" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="suggester">Recipe Suggester</TabsTrigger>
              <TabsTrigger value="generator">Idea Generator</TabsTrigger>
            </TabsList>
            <TabsContent value="suggester" className="mt-6">
              <RecipeSuggester />
            </TabsContent>
            <TabsContent value="generator" className="mt-6">
              <RecipeIdeaGenerator />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
