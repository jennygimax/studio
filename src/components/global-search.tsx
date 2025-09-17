'use client';

import { useState, useEffect } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

export function GlobalSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');

  useEffect(() => {
    const isSearchPage = pathname === '/global-search';
    // If we are not on the search page, clear the search term
    if (!isSearchPage) {
        setSearchTerm('');
    } else {
        setSearchTerm(searchParams.get('q') || '');
    }
  }, [pathname, searchParams]);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchTerm.trim() === '') {
        if (pathname === '/global-search') {
            router.push('/recipes');
        }
        return;
    }
    
    const params = new URLSearchParams();
    params.set('q', searchTerm);
    router.push(`/global-search?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSearch}>
        <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
            <Input
            placeholder="Search all recipes..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
    </form>
  );
}
