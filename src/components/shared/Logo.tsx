import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="group">
      <div className="font-headline text-2xl font-bold tracking-tight">
        Atelier Home
        <span className="text-primary group-hover:text-accent transition-colors"> UK</span>
      </div>
    </Link>
  );
}
