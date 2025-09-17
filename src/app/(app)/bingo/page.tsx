'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import { AppHeader } from '@/components/app-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { foodPairings } from '@/lib/pairings-data';
import { cn } from '@/lib/utils';
import { Star, RefreshCw, Trophy, QrCode, Timer } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { PlayerSetup } from '@/components/player-setup';
import { useApp } from '@/context/app-provider';

const BINGO_SIZE = 5;

const shuffleArray = (array: any[]) => {
  let currentIndex = array.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }
  return array;
};

const checkWin = (selected: Set<number>) => {
    const lines = [
      // Rows
      [0, 1, 2, 3, 4],
      [5, 6, 7, 8, 9],
      [10, 11, 12, 13, 14],
      [15, 16, 17, 18, 19],
      [20, 21, 22, 23, 24],
      // Columns
      [0, 5, 10, 15, 20],
      [1, 6, 11, 16, 21],
      [2, 7, 12, 17, 22],
      [3, 8, 13, 18, 23],
      [4, 9, 14, 19, 24],
      // Diagonals
      [0, 6, 12, 18, 24],
      [4, 8, 12, 16, 20],
    ];
  
    for (const line of lines) {
      if (line.every(index => selected.has(index))) {
        return true;
      }
    }
    return false;
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  };

export default function BingoPage() {
  const [board, setBoard] = useState<(string | null)[]>([]);
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [wins, setWins] = useState(0);
  const [hasWon, setHasWon] = useState(false);
  const [gameUrl, setGameUrl] = useState('');
  const { players, time, isActive, toggleTimer, resetTimer } = useApp();
  const [hasJoined, setHasJoined] = useState(false);

  useEffect(() => {
    // This runs on the client and ensures window is available
    setGameUrl(window.location.href);
  }, []);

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
    setSelected(new Set([centerIndex]));
    setHasWon(false); 
  };

  useEffect(() => {
    if (allItems.length > 0) {
      generateBoard();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allItems]);
  
  useEffect(() => {
    if (players.length > 0) {
        setHasJoined(true);
    }
  }, [players]);


  const toggleCell = (index: number) => {
    if (board[index] === 'FREE' || hasWon) return;
    const newSelected = new Set(selected);
    if (newSelected.has(index)) {
      newSelected.delete(index);
    } else {
      newSelected.add(index);
    }
    setSelected(newSelected);

    if (checkWin(newSelected)) {
      setHasWon(true);
      setWins(prev => prev + 1);
    }
  };

  const qrCodeUrl = gameUrl ? `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(gameUrl)}` : '';
  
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
        <main className={cn(
          "flex-1 p-4 md:p-6 lg:p-8 flex flex-col items-center gap-8",
          !hasJoined && "justify-center"
        )}>
            {!hasJoined ? (
                <PlayerSetup />
            ) : (
             <>
                <div className="flex w-full max-w-lg items-stretch justify-between gap-4">
                    <Card className="flex-1">
                        <CardHeader className="flex flex-row items-center justify-between p-3">
                            <CardTitle className="text-lg">Scoreboard</CardTitle>
                            <Trophy className="size-6 text-yellow-500" />
                        </CardHeader>
                        <CardContent className="p-3 pt-0">
                            <p className="text-3xl font-bold text-center">{wins} Wins</p>
                        </CardContent>
                    </Card>
                     <Card className="flex-1">
                        <CardHeader className="flex flex-row items-center justify-between p-3">
                            <CardTitle className="text-lg">Game Timer</CardTitle>
                            <Timer className="size-6 text-primary" />
                        </CardHeader>
                        <CardContent className="p-3 pt-0 flex items-center justify-center gap-4">
                            <span className="text-3xl font-bold font-mono">{formatTime(time)}</span>
                        </CardContent>
                    </Card>
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button variant="outline" className="self-center">
                                <QrCode className="mr-2" />
                                Share
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-xs">
                            <DialogHeader>
                                <DialogTitle>Scan to Play!</DialogTitle>
                            </DialogHeader>
                            {qrCodeUrl ? (
                                <div className="flex flex-col items-center justify-center gap-4 p-4">
                                    <div className="p-4 bg-white rounded-lg border">
                                        <Image src={qrCodeUrl} alt="Bingo Game QR Code" width={180} height={180} data-ai-hint="qr code"/>
                                    </div>
                                    <p className="text-sm text-muted-foreground text-center">
                                        Scan this code with your phone to join the bingo game.
                                    </p>
                                </div>
                            ) : <p>Generating QR code...</p>}
                        </DialogContent>
                    </Dialog>
                </div>
                <Card className="w-full max-w-lg">
                    <CardHeader>
                        <div className="flex justify-between items-center">
                            <div>
                                <CardTitle>{hasWon ? "BINGO! You Won!" : "Let the Fun Begin!"}</CardTitle>
                                <CardDescription>{hasWon ? "Start a new game or bask in your glory." : "Click squares to mark off items."}</CardDescription>
                            </div>
                            <Button onClick={generateBoard} variant="outline" size="sm">
                              <RefreshCw className="mr-2" />
                              New Card
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent className="flex justify-center">
                        <div className={cn("grid grid-cols-5 gap-2 relative", hasWon && "opacity-50")}>
                        {board.map((item, index) => (
                            <button
                            key={index}
                            onClick={() => toggleCell(index)}
                            className={cn(
                                'flex h-20 w-20 items-center justify-center rounded-md border p-2 text-center text-xs font-semibold transition-all',
                                'md:h-24 md:w-24 md:text-sm',
                                selected.has(index)
                                ? 'bg-primary text-primary-foreground scale-105 shadow-lg'
                                : 'bg-muted/50 hover:bg-accent'
                            )}
                            >
                            {item === 'FREE' ? <Star className="size-8" /> : item}
                            </button>
                        ))}
                        {hasWon && (
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-6xl font-extrabold text-white bg-black/70 px-6 py-3 rounded-lg -rotate-12">
                                    BINGO!
                                </div>
                            </div>
                        )}
                        </div>
                    </CardContent>
                </Card>
            </>
            )}
        </main>
    </div>
  );
}
