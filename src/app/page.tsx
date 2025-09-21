import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';

import { courses } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Header from '@/components/layout/header';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    Unlock Your English Potential with AbzalSchool
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Interactive lessons, AI-powered feedback, and personalized
                    learning paths to help you master English.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg" className="group">
                    <Link href="/dashboard">
                      Start Learning
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </div>
              </div>
              <Image
                src="https://picsum.photos/seed/hero/600/400"
                width={600}
                height={400}
                alt="Hero"
                data-ai-hint="learning education"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
              />
            </div>
          </div>
        </section>

        <section id="courses" className="w-full bg-secondary py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
                  Our Courses
                </div>
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
                  Find the Right Course for You
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  From beginner to advanced, our courses are designed to help
                  you achieve fluency. All prices are in Kazakhstani Tenge (₸).
                </p>
              </div>
            </div>
            <div className="mx-auto grid grid-cols-1 gap-6 py-12 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <Card
                  key={course.id}
                  className="transform transition-transform duration-300 hover:scale-105 hover:shadow-xl"
                >
                  <CardHeader>
                    <div className="mb-4 flex items-center justify-center">
                      <Image
                        src={course.imageUrl}
                        width={400}
                        height={250}
                        alt={course.title}
                        data-ai-hint="language learning"
                        className="rounded-lg object-cover"
                      />
                    </div>
                    <CardTitle className="font-headline">{course.title}</CardTitle>
                    <Badge variant="outline">{course.level}</Badge>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4 text-muted-foreground">
                      {course.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <p className="text-2xl font-bold">
                        {course.price.toLocaleString('kk-KZ')} ₸
                      </p>
                      <Button asChild>
                        <Link href={`/courses/${course.id}/lessons/1`}>
                          <BookOpen className="mr-2 h-4 w-4" />
                          View Course
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="flex w-full shrink-0 flex-col items-center gap-2 border-t px-4 py-6 sm:flex-row md:px-6">
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} AbzalSchool. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
