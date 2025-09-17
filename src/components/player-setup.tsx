'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useApp } from '@/context/app-provider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { UserPlus } from 'lucide-react';

const playerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  favoriteFood: z.string().min(2, 'Favorite food must be at least 2 characters.'),
});

export function PlayerSetup() {
  const { addPlayer } = useApp();

  const form = useForm<z.infer<typeof playerSchema>>({
    resolver: zodResolver(playerSchema),
    defaultValues: {
      name: '',
      favoriteFood: '',
    },
  });

  function onSubmit(values: z.infer<typeof playerSchema>) {
    addPlayer(values);
    form.reset();
  }

  return (
    <Card className="w-full max-w-lg">
        <CardHeader>
            <CardTitle>Join the Game</CardTitle>
            <CardDescription>Enter your name and favorite food to get started.</CardDescription>
        </CardHeader>
        <CardContent>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col sm:flex-row items-start gap-4">
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem className="flex-1 w-full">
                            <FormLabel>Player Name</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., Jane Doe" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="favoriteFood"
                        render={({ field }) => (
                            <FormItem className="flex-1 w-full">
                            <FormLabel>Favorite Food</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., Sushi" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <div className="self-end h-full">
                         <Button type="submit" className="mt-2 sm:mt-0">
                            <UserPlus className="mr-2" />
                            Join Game
                        </Button>
                    </div>
                </form>
            </Form>
        </CardContent>
    </Card>
  );
}
