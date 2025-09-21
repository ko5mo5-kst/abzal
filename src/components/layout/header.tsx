'use client';

import Link from 'next/link';
import { BookOpen, User, Users } from 'lucide-react';
import { usePathname } from 'next/navigation';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

export default function Header() {
  const pathname = usePathname();
  const isDashboard = pathname.startsWith('/dashboard') || pathname.startsWith('/teacher') || pathname.startsWith('/courses');

  return (
    <header className="sticky top-0 z-50 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <Link href="/" className="flex items-center gap-2">
        <BookOpen className="h-6 w-6 text-primary" />
        <span className="font-headline text-lg font-semibold">AbzalSchool</span>
      </Link>
      <nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
        <Link
          href="/#courses"
          className="text-muted-foreground transition-colors hover:text-foreground"
        >
          Курсы
        </Link>
        <Link
          href="/dashboard"
          className={cn("transition-colors hover:text-foreground", isDashboard ? "text-foreground" : "text-muted-foreground")}
        >
          Панель управления
        </Link>
         <Link
          href="/#contacts"
          className="text-muted-foreground transition-colors hover:text-foreground"
        >
          Контакты
        </Link>
      </nav>
      <div className="ml-auto flex items-center gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              <Users className="mr-2 h-4 w-4" />
              Демо-версия
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Войти как</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/dashboard">
                <User className="mr-2 h-4 w-4" />
                Студент
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/teacher/dashboard">
                <User className="mr-2 h-4 w-4" />
                Учитель
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
