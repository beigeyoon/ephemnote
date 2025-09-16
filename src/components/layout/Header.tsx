import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="border-b bg-white">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-gray-900">
            EphemNote
          </Link>
          <nav className="flex items-center space-x-4">
            <Button variant="outline" asChild>
              <Link href="/new">새 노트</Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
