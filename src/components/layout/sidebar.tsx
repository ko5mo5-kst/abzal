'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  LayoutDashboard,
  MessageSquare,
  Users,
  Award,
  BookMarked
} from 'lucide-react';

import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { courses } from '@/lib/data';

type NavItem = {
  href: string;
  icon: React.ElementType;
  label: string;
};

export default function Sidebar({ role }: { role: 'student' | 'teacher' }) {
  const pathname = usePathname();

  const studentNavItems: NavItem[] = [
    { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/dashboard#my-courses', icon: BookMarked, label: 'My Courses' },
    { href: '/dashboard#achievements', icon: Award, label: 'Achievements' },
    { href: '/dashboard#chat', icon: MessageSquare, label: 'Chat' },
  ];

  const teacherNavItems: NavItem[] = [
    { href: '/teacher/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/teacher/dashboard#students', icon: Users, label: 'Students' },
    { href: '/teacher/dashboard#gamification', icon: Award, label: 'Gamification' },
  ];

  const navItems = role === 'student' ? studentNavItems : teacherNavItems;

  return (
    <aside className="fixed inset-y-0 left-0 z-10 hidden w-14 flex-col border-r bg-background sm:flex">
      <nav className="flex flex-col items-center gap-4 px-2 sm:py-5">
        <Link
          href="/"
          className="group flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:h-8 md:w-8 md:text-base"
        >
          <BookOpen className="h-4 w-4 transition-all group-hover:scale-110" />
          <span className="sr-only">AbzalSchool</span>
        </Link>
        <TooltipProvider>
          {navItems.map((item) => (
            <Tooltip key={item.href}>
              <TooltipTrigger asChild>
                <Link
                  href={item.href}
                  className={cn(
                    'flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8',
                    (pathname === item.href || (pathname.startsWith('/courses') && item.href.includes('courses'))) && 'bg-accent text-accent-foreground'
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  <span className="sr-only">{item.label}</span>
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right">{item.label}</TooltipContent>
            </Tooltip>
          ))}
        </TooltipProvider>
      </nav>
      {role === 'student' && (
        <nav className="mt-auto flex flex-col items-center gap-4 px-2 sm:py-5">
           <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                <Link
                    href="/#courses"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8"
                >
                    <BookMarked className="h-5 w-5" />
                    <span className="sr-only">All Courses</span>
                </Link>
                </TooltipTrigger>
                <TooltipContent side="right">All Courses</TooltipContent>
            </Tooltip>
           </TooltipProvider>
        </nav>
      )}
    </aside>
  );
}
