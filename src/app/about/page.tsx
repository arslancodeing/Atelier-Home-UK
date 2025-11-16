
'use client';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AboutPage() {
    const collageImages = [
        PlaceHolderImages.find(img => img.id === 'product-sofa-1'),
        PlaceHolderImages.find(img => img.id === 'product-table-1'),
        PlaceHolderImages.find(img => img.id === 'product-chair-1'),
        PlaceHolderImages.find(img => img.id === 'product-lamp-1'),
        PlaceHolderImages.find(img => img.id === 'product-bed-1'),
        PlaceHolderImages.find(img => img.id === 'product-cabinet-1'),
    ].filter(Boolean);


    return (
        <div className="container mx-auto px-4 py-12">
             <header className="text-center mb-12">
                <h1 className="font-headline text-4xl md:text-5xl">About Atelier Home</h1>
                <p className="mt-2 text-lg text-muted-foreground">The story behind the craft.</p>
            </header>
            <main>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                    <div className="grid grid-cols-3 grid-rows-3 gap-4 h-[600px]">
                        {collageImages.map((image, index) => {
                            if (!image) return null;
                            
                            const gridClasses = [
                                'col-span-2 row-span-2', // Sofa
                                'col-span-1 row-span-1', // Table
                                'col-span-1 row-span-1', // Chair
                                'col-span-1 row-span-2', // Lamp
                                'col-span-2 row-span-1', // Bed
                                'col-span-1 row-span-1', // Cabinet
                            ];

                            return (
                                <div key={image.id} className={`relative aspect-square rounded-lg overflow-hidden shadow-lg ${gridClasses[index]}`}>
                                    <Image
                                        src={image.imageUrl}
                                        alt={image.description}
                                        fill
                                        className="object-cover"
                                        data-ai-hint={image.imageHint}
                                        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                                    />
                                </div>
                            )
                        })}
                    </div>
                    <div className="space-y-4">
                        <p className="text-muted-foreground leading-relaxed">
                            At our core, we believe that great furniture does more than fill a space — it transforms a home. Our mission is to bring you beautifully designed, high-quality furniture that blends comfort, style, and functionality. Whether you're furnishing a cozy flat, a modern studio, or a family home, we’re here to help you create a space that truly reflects who you are.
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                            We offer a carefully curated collection of furniture crafted with exceptional materials, thoughtful details, and timeless aesthetics. Every product is selected with one purpose in mind: to elevate your home with pieces that last.
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                            What sets us apart is the experience we create. From advanced search filters and immersive product pages to AI-powered style recommendations that analyze your taste, we make it easier than ever to find the perfect piece. With a seamless shopping journey, secure checkout, fast UK delivery, and real-time order tracking, we ensure every step feels smooth and reliable.
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                            Our platform combines modern design with smart technology — elegant typography, clean layouts, and subtle animations come together to create a premium, enjoyable browsing experience. And because customer care comes first, our dedicated support team and intelligent assistance tools are always available to guide you, whether you need product advice or help with your order.
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                            We are more than a furniture store — we are your partner in building a home you love. Let’s create something beautiful together.
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
}
