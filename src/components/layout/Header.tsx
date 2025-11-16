
'use client';
import { ShoppingCart, User, Heart, GitCompareArrows, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/shared/Logo';
import { useCart } from '@/hooks/use-cart';
import { CartSheet } from '@/components/cart/CartSheet';
import { GlobalSearch } from './GlobalSearch';
import { MainNav } from './MainNav';
import Link from 'next/link';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet';
import { useState } from 'react';

export function Header() {
  const { items } = useCart();
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center px-4">
        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-3/4">
               <SheetHeader className="p-4 border-b">
                 <SheetTitle className="sr-only">Main Menu</SheetTitle>
                 <Logo />
               </SheetHeader>
               <div className="flex flex-col h-full">
                <nav className="flex-grow p-4">
                   <MainNav className="flex-col items-start gap-4" onLinkClick={() => setIsMobileMenuOpen(false)} />
                </nav>
               </div>
            </SheetContent>
          </Sheet>
        </div>
        
        <div className="hidden md:flex">
          <Logo />
        </div>
        
        <div className="hidden md:flex ml-10">
          <MainNav />
        </div>
        
        <div className="flex-1 md:flex-grow-0 md:ml-auto flex items-center justify-end gap-2">
          <div className="w-full max-w-[200px] sm:max-w-xs transition-all duration-300 ease-in-out focus-within:max-w-sm">
            <GlobalSearch />
          </div>
          <Button variant="ghost" size="icon" asChild>
            <Link href="/compare" title="Compare Products">
                <GitCompareArrows className="h-5 w-5" />
                <span className="sr-only">Compare Products</span>
            </Link>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <Link href="/wishlist" title="Wishlist">
                <Heart className="h-5 w-5" />
                <span className="sr-only">Wishlist</span>
            </Link>
          </Button>
          <Button variant="ghost" size="icon">
            <User className="h-5 w-5" />
            <span className="sr-only">Account</span>
          </Button>
          <CartSheet>
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                  {itemCount}
                </span>
              )}
              <span className="sr-only">Shopping Cart</span>
            </Button>
          </CartSheet>
        </div>
      </div>
    </header>
  );
}
