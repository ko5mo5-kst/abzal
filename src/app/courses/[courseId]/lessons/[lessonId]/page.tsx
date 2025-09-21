import Link from 'next/link';
import { ArrowLeft, Book, Check } from 'lucide-react';
import { courses } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import DashboardLayout from '@/components/dashboard/layout';
import FeedbackTool from './feedback-tool';

export default function LessonPage({
  params,
}: {
  params: { courseId: string; lessonId: string };
}) {
  const course = courses.find((c) => c.id === params.courseId);
  if (!course) {
    return (
      <DashboardLayout role="student">
        <div>Course not found</div>
      </DashboardLayout>
    );
  }

  const lesson = course.lessons.find((l) => l.id === params.lessonId);
  if (!lesson) {
    return (
      <DashboardLayout role="student">
        <div>Lesson not found</div>
      </DashboardLayout>
    );
  }

  const lessonIndex = course.lessons.findIndex((l) => l.id === params.lessonId);
  const nextLesson = course.lessons[lessonIndex + 1];
  const prevLesson = course.lessons[lessonIndex - 1];

  return (
    <DashboardLayout role="student">
      <div className="mx-auto grid w-full max-w-6xl gap-2">
        <div className="mb-4">
          <Button variant="outline" size="sm" asChild>
            <Link href="/dashboard">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Link>
          </Button>
        </div>
        <h1 className="font-headline text-3xl font-semibold">{course.title}</h1>
        <p className="text-muted-foreground">{lesson.title}</p>
      </div>

      <div className="mx-auto mt-6 grid w-full max-w-6xl grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-0">
              <div className="aspect-video">
                <iframe
                  className="h-full w-full rounded-t-lg"
                  src={lesson.videoUrl}
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-6">
                <h2 className="font-headline text-2xl font-semibold">
                  Lesson Content
                </h2>
                <p className="mt-4 leading-relaxed">{lesson.textContent}</p>
              </div>
            </CardContent>
          </Card>
          <FeedbackTool course={course} lesson={lesson} />
        </div>
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Book /> Course Lessons</CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible defaultValue={`item-${lessonIndex}`}>
                {course.lessons.map((l, index) => (
                  <AccordionItem value={`item-${index}`} key={l.id}>
                    <AccordionTrigger>
                      <div className="flex items-center gap-2">
                        {l.id < lesson.id ? (
                           <Check className="h-5 w-5 text-primary" />
                        ) : (
                          <div className={`h-5 w-5 rounded-full flex items-center justify-center text-xs ${l.id === lesson.id ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                           {index + 1}
                          </div>
                        )}
                        <span>{l.title}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <Button variant="link" asChild className="p-0">
                         <Link href={`/courses/${course.id}/lessons/${l.id}`}>
                            Go to lesson
                         </Link>
                      </Button>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {prevLesson ? (
              <Button variant="outline" asChild>
                <Link href={`/courses/${course.id}/lessons/${prevLesson.id}`}>
                  Previous Lesson
                </Link>
              </Button>
            ) : <div />}
            {nextLesson && (
              <Button asChild>
                <Link href={`/courses/${course.id}/lessons/${nextLesson.id}`}>
                  Next Lesson
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
