'use client';

import * as React from 'react';
import Autoplay from 'embla-carousel-autoplay';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { FUN_FACTS } from '@/lib/fun-facts';
import { Lightbulb } from 'lucide-react';

export function FeaturedFacts() {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );
  
  const [shuffledFacts, setShuffledFacts] = React.useState<string[]>([]);

  React.useEffect(() => {
    // Shuffle facts on client-side to avoid hydration mismatch
    setShuffledFacts([...FUN_FACTS].sort(() => Math.random() - 0.5));
  }, []);
  
  if (shuffledFacts.length === 0) {
    return null; // Or a loading skeleton
  }

  return (
    <Card>
      <CardContent className="p-4">
        <Carousel
          plugins={[plugin.current]}
          className="w-full"
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
        >
          <CarouselContent>
            {shuffledFacts.map((fact, index) => (
              <CarouselItem key={index}>
                <div className="flex items-center gap-4">
                    <div className="bg-primary/10 text-primary p-3 rounded-full">
                        <Lightbulb className="size-6" />
                    </div>
                    <div>
                        <h4 className="font-semibold text-primary">Fun Fact</h4>
                        <p className="text-sm text-muted-foreground">{fact}</p>
                    </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </CardContent>
    </Card>
  );
}
