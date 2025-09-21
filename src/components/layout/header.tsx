'use client';

import Link from 'next/link';
import { BookOpen, User, Users, Menu } from 'lucide-react';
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
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export default function Header() {
  const pathname = usePathname();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const isDashboard = pathname.startsWith('/dashboard') || pathname.startsWith('/teacher') || pathname.startsWith('/courses');

  const navLinks = [
    { href: "/#courses", label: "Курсы" },
    { href: "/dashboard", label: "Панель управления", active: isDashboard },
  ];
  
  const navLinksRight = [
    { href: "/#testimonials", label: "Отзывы" },
    { href: "/#contacts", label: "Контакты" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2 md:hidden">
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Открыть меню</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <nav className="grid gap-6 text-lg font-medium mt-8">
                  <Link href="/" className="flex items-center gap-2 mb-4" onClick={() => setIsSheetOpen(false)}>
                      <BookOpen className="h-6 w-6 text-primary" />
                      <span className="font-headline text-lg font-semibold">AbzalSchool</span>
                  </Link>
                  {[...navLinks, ...navLinksRight].map(link => (
                      <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setIsSheetOpen(false)}
                          className={cn("text-muted-foreground transition-colors hover:text-foreground", link.active && "text-foreground")}
                      >
                          {link.label}
                      </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>

        <nav className="hidden items-center gap-5 text-sm md:flex lg:gap-6">
          {navLinks.map(link => (
              <Link
                  key={link.href}
                  href={link.href}
                  className={cn("text-muted-foreground transition-colors hover:text-foreground", link.active && "text-foreground")}
              >
                  {link.label}
              </Link>
          ))}
        </nav>

        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-primary" />
              <span className="font-headline text-lg font-semibold">AbzalSchool</span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <nav className="hidden items-center gap-5 text-sm md:flex lg:gap-6">
              {navLinksRight.map(link => (
                  <Link
                      key={link.href}
                      href={link.href}
                      className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                      {link.label}
                  </Link>
              ))}
          </nav>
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
      </div>
    </header>
  );
}
