'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from '@/components/ui/command';
import { products } from '@/lib/products';

export function GlobalSearch() {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<typeof products>([]);
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const getSuggestions = useCallback((searchQuery: string) => {
    if (!searchQuery) {
      return [];
    }
    const lowerCaseQuery = searchQuery.toLowerCase();
    return products
      .filter((product) => product.name.toLowerCase().includes(lowerCaseQuery))
      .slice(0, 5);
  }, []);

  useEffect(() => {
    if (query.length > 1) {
      const newSuggestions = getSuggestions(query);
      setSuggestions(newSuggestions);
      setIsOpen(newSuggestions.length > 0);
    } else {
      setSuggestions([]);
      setIsOpen(false);
    }
  }, [query, getSuggestions]);

  const handleSelect = (productName: string) => {
    const product = products.find(p => p.name === productName);
    if (product) {
      router.push(`/products/${product.id}`);
      setQuery('');
      setIsOpen(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/products?q=${encodeURIComponent(query.trim())}`);
      setQuery('');
      setIsOpen(false);
    }
  };

  return (
    <div className="relative">
      <form onSubmit={handleSearchSubmit}>
        <Command shouldFilter={false}>
          <CommandInput
            placeholder="Search products..."
            value={query}
            onValueChange={setQuery}
            onBlur={() => setTimeout(() => setIsOpen(false), 100)}
            onFocus={() => query.length > 1 && setIsOpen(true)}
          />
          {isOpen && (
            <CommandList className="absolute top-full mt-1 w-full bg-background border rounded-md shadow-lg z-50">
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup heading="Suggestions">
                {suggestions.map((product) => (
                  <CommandItem key={product.id} onSelect={() => handleSelect(product.name)}>
                    {product.name}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          )}
        </Command>
      </form>
    </div>
  );
}
