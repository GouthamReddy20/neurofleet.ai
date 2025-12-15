import Link from 'next/link';
import { Bus } from 'lucide-react';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" prefetch={false}>
      <Bus className="h-7 w-7 text-primary" />
      <span className="font-headline text-xl font-bold tracking-tight">
        FleetWise AI
      </span>
    </Link>
  );
}
