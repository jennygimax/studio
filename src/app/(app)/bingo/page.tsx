'use client';

import { useState, useEffect, useMemo } from 'react';
import { AppHeader } from '@/components/app-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { foodPairings } from '@/lib/pairings-data';
import { cn } from '@/lib/utils';
import { Star, RefreshCw, Hand } from 'lucide-react';

const BINGO_SIZE = 5;

// Function to shuffle an array
const shuffleArray = (array: any[]) => {
  let currentIndex = array.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }
  return array;
};

export default function BingoPage() {
  const [board, setBoard] = useState<(string | null)[]>([]);
  const [selected, setSelected] = useState<Set<number>>(new Set());

  const allItems = useMemo(() => {
    const items = new Set<string>();
    foodPairings.forEach(pairing => {
      items.add(pairing.item);
      pairing.pairsWith.forEach(p => items.add(p));
    });
    return Array.from(items);
  }, []);

  const generateBoard = () => {
    const shuffledItems = shuffleArray([...allItems]);
    const newBoard = shuffledItems.slice(0, BINGO_SIZE * BINGO_SIZE);
    const centerIndex = Math.floor((BINGO_SIZE * BINGO_SIZE) / 2);
    newBoard[centerIndex] = 'FREE';
    setBoard(newBoard);
    setSelected(new Set([centerIndex])); // Auto-select the free space
  };

  useEffect(() => {
    // Generate on mount for client-side rendering to avoid hydration issues
    if (allItems.length > 0) {
      generateBoard();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allItems]);

  const toggleCell = (index: number) => {
    if (board[index] === 'FREE') return;
    const newSelected = new Set(selected);
    if (newSelected.has(index)) {
      newSelected.delete(index);
    } else {
      newSelected.add(index);
    }
    setSelected(newSelected);
  };
  
  if (board.length === 0) {
      return (
        <div className="flex flex-1 flex-col">
          <AppHeader title="Foodie Bingo" />
          <main className="flex-1 p-4 md:p-6 lg:p-8 flex items-center justify-center">
              <p>Loading Game...</p>
          </main>
        </div>
      );
  }

  return (
    <div className="flex flex-1 flex-col">
        <AppHeader title="Foodie Bingo!" />
        <main className="flex-1 p-4 md:p-6 lg:p-8 flex justify-center items-start">
            <Card className="w-full max-w-lg">
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <div>
                            <CardTitle>Let the Fun Begin!</CardTitle>
                            <CardDescription>Click the squares to mark off items you've tried.</CardDescription>
                        </div>
                        <Button onClick={generateBoard} variant="outline" size="sm">
                          <RefreshCw className="mr-2 size-4" />
                          New Card
                        </Button>
                    </div>
                </CardHeader>
                <CardContent className="flex justify-center">
                    <div className="grid grid-cols-5 gap-2">
                    {board.map((item, index) => (
                        <button
                        key={index}
                        onClick={() => toggleCell(index)}
                        className={cn(
                            'flex h-20 w-20 items-center justify-center rounded-md border p-2 text-center text-xs font-semibold transition-colors',
                            'md:h-24 md:w-24 md:text-sm',
                            selected.has(index)
                            ? 'bg-primary text-primary-foreground scale-105 shadow-lg'
                            : 'bg-muted/50 hover:bg-accent'
                        )}
                        >
                        {item === 'FREE' ? <Star className="size-8" /> : item}
                        </button>
                    ))}
                    </div>
                </CardContent>
            </Card>
        </main>
    </div>
  );
}
