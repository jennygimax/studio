'use client';

import { useState, useEffect } from 'react';
import { AppHeader } from '@/components/app-header';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Timer, User, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Mock data for players - in a real app, this would come from a backend
const initialPlayers = [
  { id: '1', name: 'Alice', score: 2, avatar: 'https://picsum.photos/seed/p1/40/40' },
  { id: '2', name: 'Bob', score: 1, avatar: 'https://picsum.photos/seed/p2/40/40' },
  { id: '3', name: 'Charlie', score: 3, avatar: 'https://picsum.photos/seed/p3/40/40' },
  { id: '4', name: 'Diana', score: 1, avatar: 'https://picsum.photos/seed/p4/40/40' },
];

export default function ScoreKeeperPage() {
  const [players, setPlayers] = useState(initialPlayers);
  const [time, setTime] = useState(300); // 5 minutes in seconds
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && time > 0) {
      interval = setInterval(() => {
        setTime((time) => time - 1);
      }, 1000);
    } else if (time === 0) {
      setIsActive(false);
    }
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isActive, time]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  };

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setTime(300);
  };
  
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);

  return (
    <div className="flex flex-1 flex-col">
      <AppHeader title="Score Keeper" />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="max-w-4xl mx-auto grid gap-8">
            <Card>
                <CardHeader className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div>
                        <CardTitle className="text-2xl">Game Timer</CardTitle>
                        <CardDescription>The current game session timer.</CardDescription>
                    </div>
                    <div className="flex items-center gap-4 bg-muted p-4 rounded-lg">
                        <Timer className="size-8 text-primary" />
                        <span className="text-4xl font-bold font-mono">{formatTime(time)}</span>
                        <div className="flex gap-2">
                             <Button onClick={toggleTimer} variant="outline">{isActive ? 'Pause' : 'Start'}</Button>
                             <Button onClick={resetTimer} variant="secondary">Reset</Button>
                        </div>
                    </div>
                </CardHeader>
            </Card>

            <Card>
            <CardHeader>
                <CardTitle>Player Leaderboard</CardTitle>
                <CardDescription>Scores from the current bingo game.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead className="w-[80px]">Rank</TableHead>
                    <TableHead>Player</TableHead>
                    <TableHead className="text-right">Score</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {sortedPlayers.map((player, index) => (
                    <TableRow key={player.id}>
                        <TableCell className="font-bold text-lg">{index + 1}</TableCell>
                        <TableCell>
                            <div className="flex items-center gap-3">
                                <Avatar>
                                    <AvatarImage src={player.avatar} alt={player.name} data-ai-hint="player avatar"/>
                                    <AvatarFallback>{player.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <span className="font-semibold">{player.name}</span>
                                {index === 0 && <Badge variant="default"><Trophy className="mr-1" />Winner</Badge>}
                            </div>
                        </TableCell>
                        <TableCell className="text-right font-bold text-lg">{player.score}</TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}
