
'use client';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuLink,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import React from 'react';
import { productCategories, productStyles } from '@/lib/products';

const navLinks = [
  { href: '/about', label: 'About' },
  { href: '/support', label: 'Support' },
];

export function MainNav({ className, onLinkClick }: { className?: string, onLinkClick?: () => void }) {
  return (
    <NavigationMenu orientation="vertical" className={cn("z-20", className)}>
      <NavigationMenuList className={cn("gap-6", className && "flex-col items-start gap-4 space-x-0")}>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Products</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
              <ListItem href="/products" title="All Products" onClick={onLinkClick}>
                Browse our entire collection.
              </ListItem>
              <li className="col-span-full md:col-span-1">
                <p className="font-semibold p-2">Shop by Category</p>
                <ul className="grid grid-cols-2">
                {productCategories.map((category) => (
                  <ListItem key={category} href={`/products?category=${category}`} title={category} onClick={onLinkClick} />
                ))}
                </ul>
              </li>
               <li className="col-span-full md:col-span-1">
                <p className="font-semibold p-2">Shop by Style</p>
                <ul className="grid grid-cols-2">
                {productStyles.map((style) => (
                  <ListItem key={style} href={`/products?style=${style}`} title={style} onClick={onLinkClick} />
                ))}
                </ul>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        {navLinks.map((link) => (
          <NavigationMenuItem key={link.href}>
             <Link href={link.href} passHref legacyBehavior>
              <NavigationMenuLink className={navigationMenuTriggerStyle()} onClick={onLinkClick}>
                {link.label}
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

const ListItem = React.forwardRef<React.ElementRef<'a'>, React.ComponentPropsWithoutRef<'a'>>(
  ({ className, title, children, onClick, ...props }, ref) => {
    return (
      <li>
        <NavigationMenuLink asChild>
          <a
            ref={ref}
            className={cn(
              'block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground',
              className
            )}
            onClick={onClick}
            {...props}
          >
            <div className="text-sm font-medium leading-none">{title}</div>
            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">{children}</p>
          </a>
        </NavigationMenuLink>
      </li>
    );
  }
);
ListItem.displayName = 'ListItem';
