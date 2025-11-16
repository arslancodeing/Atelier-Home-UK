
import Link from 'next/link';
import { Logo } from '@/components/shared/Logo';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="md:col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-4 text-muted-foreground text-sm">
              Timeless furniture for the modern British home.
            </p>
             <div className="mt-6 flex space-x-4">
                <Link href="#" className="text-muted-foreground hover:text-foreground">
                    <Facebook className="h-5 w-5" />
                </Link>
                 <Link href="#" className="text-muted-foreground hover:text-foreground">
                    <Instagram className="h-5 w-5" />
                </Link>
                 <Link href="#" className="text-muted-foreground hover:text-foreground">
                    <Twitter className="h-5 w-5" />
                </Link>
            </div>
          </div>
          
          <div>
            <h4 className="font-headline text-lg font-semibold">Shop</h4>
            <ul className="mt-4 space-y-2">
              <li><Link href="/products" className="text-muted-foreground hover:text-foreground text-sm">All Products</Link></li>
              <li><Link href="/products?category=Sofas" className="text-muted-foreground hover:text-foreground text-sm">Sofas</Link></li>
              <li><Link href="/products?category=Chairs" className="text-muted-foreground hover:text-foreground text-sm">Chairs</Link></li>
              <li><Link href="/products?category=Tables" className="text-muted-foreground hover:text-foreground text-sm">Tables</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-headline text-lg font-semibold">About Us</h4>
            <ul className="mt-4 space-y-2">
              <li><Link href="/about" className="text-muted-foreground hover:text-foreground text-sm">Our Story</Link></li>
              <li><Link href="/testimonials" className="text-muted-foreground hover:text-foreground text-sm">Testimonials</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground text-sm">Sustainability</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground text-sm">Careers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-headline text-lg font-semibold">Support</h4>
            <ul className="mt-4 space-y-2">
              <li><Link href="/support" className="text-muted-foreground hover:text-foreground text-sm">Contact Us</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground text-sm">Delivery & Returns</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground text-sm">FAQs</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                 <div>
                    <p className="font-semibold">Subscribe to our newsletter</p>
                    <p className="text-sm text-muted-foreground">Get the latest deals and style inspiration.</p>
                </div>
                <form className="flex w-full max-w-sm items-center space-x-2">
                    <Input type="email" placeholder="Email" />
                    <Button type="submit">Subscribe</Button>
                </form>
            </div>
            <div className="mt-8 text-center text-sm text-muted-foreground space-y-2">
                <p>&copy; {new Date().getFullYear()} Atelier Home UK. All rights reserved.</p>
            </div>
        </div>
      </div>
    </footer>
  );
}
