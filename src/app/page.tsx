import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/products/ProductCard';
import { products } from '@/lib/products';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';
import { RecentlyViewed } from '@/components/products/RecentlyViewed';
import { ShopTheLook } from '@/components/products/ShopTheLook';
import { HomepageTestimonials } from '@/components/testimonials/HomepageTestimonials';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-1');
  const featuredProducts = products.slice(0, 20);

  return (
    <div className="flex flex-col">
      {heroImage && (
        <section className="relative w-full h-[60vh] md:h-[80vh] text-white overflow-hidden">
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover animate-fade-in"
            priority
            data-ai-hint={heroImage.imageHint}
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center p-4">
            <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold !leading-tight animate-slide-up-fade">
              Crafted for Life
            </h1>
            <p className="mt-4 max-w-xl text-lg md:text-xl animate-slide-up-fade [animation-delay:0.2s]">
              Discover timeless furniture that brings warmth and elegance to your home.
            </p>
            <Button asChild size="lg" className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/40 animate-slide-up-fade [animation-delay:0.4s]">
              <Link href="/products">Explore Collections</Link>
            </Button>
          </div>
        </section>
      )}

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl md:text-4xl text-center mb-12">Featured Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline">
              <Link href="/products">Shop All Products <ArrowRight className="ml-2" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <ShopTheLook />

      <HomepageTestimonials />
      
      <RecentlyViewed />

    </div>
  );
}
