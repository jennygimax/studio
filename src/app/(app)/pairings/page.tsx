import { AppHeader } from '@/components/app-header';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { foodPairings } from '@/lib/pairings-data';
import { Badge } from '@/components/ui/badge';
import { BingoGame } from '@/components/bingo-game';

export default function PairingsPage() {
  return (
    <div className="flex flex-1 flex-col">
      <AppHeader title="Food Pairings" />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="max-w-4xl mx-auto space-y-8">
            <Card>
            <CardHeader>
                <CardTitle>Classic Food Pairings</CardTitle>
                <CardDescription>
                Discover classic flavor combinations to inspire your next meal.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead className="w-[200px]">Food Item</TableHead>
                    <TableHead>Goes Well With</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {foodPairings.map((pairing) => (
                    <TableRow key={pairing.item}>
                        <TableCell className="font-semibold">{pairing.item}</TableCell>
                        <TableCell>
                        <div className="flex flex-wrap gap-2">
                            {pairing.pairsWith.map((pair) => (
                            <Badge key={pair} variant="secondary">
                                {pair}
                            </Badge>
                            ))}
                        </div>
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </CardContent>
            </Card>

            <BingoGame />
        </div>
      </main>
    </div>
  );
}
