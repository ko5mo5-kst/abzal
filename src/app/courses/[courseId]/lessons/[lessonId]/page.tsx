'use client';

import Link from 'next/link';
import { useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import { ArrowLeft, Book, Check, ChevronRight, GraduationCap } from 'lucide-react';
import { courses } from '@/lib/data';
import type { Course, Lesson, QuizQuestion } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';


type Language = 'en' | 'ru';

const Flag = ({ lang }: { lang: Language }) => {
  const countryCode = lang === 'en' ? 'us' : 'ru';
  return (
    <img
      src={`https://flagcdn.com/w20/${countryCode}.png`}
      width="20"
      alt={countryCode}
    />
  );
};


function LessonQuiz({ lesson, onComplete }: { lesson: Lesson; onComplete: (score: number) => void }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [incorrectAttempts, setIncorrectAttempts] = useState(0);
  const [isIncorrect, setIsIncorrect] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const currentQuestion = lesson.quiz[currentQuestionIndex];

  const handleAnswer = () => {
    if (!selectedOptionId) return;

    if (selectedOptionId === currentQuestion.correctOptionId) {
      setIsIncorrect(false);
      setShowExplanation(false);
      setSelectedOptionId(null);
      if (currentQuestionIndex < lesson.quiz.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        const totalQuestions = lesson.quiz.length;
        const score = Math.max(0, 100 - (incorrectAttempts / totalQuestions) * 100);
        onComplete(score);
      }
    } else {
      setIsIncorrect(true);
      setShowExplanation(true);
      setIncorrectAttempts(incorrectAttempts + 1);
    }
  };

  if (!lesson.quiz || lesson.quiz.length === 0) {
    return null;
  }
  
  const progress = ((currentQuestionIndex) / lesson.quiz.length) * 100;

  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle>Тест по уроку</CardTitle>
        <CardDescription>
          Вопрос {currentQuestionIndex + 1} из {lesson.quiz.length}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Progress value={progress} className="mb-4" />
        <p className="font-semibold mb-4">{currentQuestion.question}</p>
        <RadioGroup
          value={selectedOptionId || ''}
          onValueChange={(value) => {
            setSelectedOptionId(value);
            setIsIncorrect(false);
            setShowExplanation(false);
          }}
        >
          {currentQuestion.options.map((option) => (
            <div
              key={option.id}
              className={cn(
                'flex items-center space-x-2 rounded-md border p-3 transition-colors',
                isIncorrect && selectedOptionId === option.id
                  ? 'border-destructive bg-destructive/10'
                  : ''
              )}
            >
              <RadioGroupItem value={option.id} id={option.id} />
              <Label htmlFor={option.id} className="flex-1 cursor-pointer">
                {option.text}
              </Label>
            </div>
          ))}
        </RadioGroup>
        {showExplanation && (
          <div className="mt-4 rounded-md border border-destructive bg-destructive/10 p-3 text-sm text-destructive-foreground">
            <p className="font-bold">Неверно.</p>
            <p>{currentQuestion.explanation}</p>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleAnswer} disabled={!selectedOptionId}>
          Ответить
        </Button>
      </CardFooter>
    </Card>
  );
}

export default function LessonPage() {
  const params = useParams<{ courseId: string; lessonId: string }>();
  const [language, setLanguage] = useState<Language>('ru');
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [showQuiz, setShowQuiz] = useState(false);
  const [showResultModal, setShowResultModal] = useState(false);

  const course = courses.find((c) => c.id === params.courseId);

  const lesson = useMemo(() => {
    if (!course) return null;
    return course.lessons.find((l) => l.id === params.lessonId);
  }, [course, params.lessonId]);

  if (!course) {
    return (
      <DashboardLayout role="student">
        <div>Курс не найден</div>
      </DashboardLayout>
    );
  }

  if (!lesson) {
    return (
      <DashboardLayout role="student">
        <div>Урок не найден</div>
      </DashboardLayout>
    );
  }

  const lessonIndex = course.lessons.findIndex((l) => l.id === params.lessonId);
  const nextLesson = course.lessons[lessonIndex + 1];
  const prevLesson = course.lessons[lessonIndex - 1];

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'ru' : 'en'));
  };

  const textContent = language === 'ru' ? lesson.textContentRu : lesson.textContentEn;

  const handleQuizComplete = (score: number) => {
    setQuizScore(score);
    setShowResultModal(true);
  };
  
  const grade = useMemo(() => {
    if(quizScore === null) return "N/A";
    if (quizScore >= 90) return '5 (Отлично)';
    if (quizScore >= 75) return '4 (Хорошо)';
    if (quizScore >= 60) return '3 (Удовлетворительно)';
    return '2 (Неудовлетворительно)';
  }, [quizScore]);


  return (
    <DashboardLayout role="student">
       <AlertDialog open={showResultModal} onOpenChange={setShowResultModal}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Тест завершен!</AlertDialogTitle>
            <AlertDialogDescription>
              Вы успешно прошли тест по уроку.
              <div className="mt-4 text-center">
                 <p className="text-lg font-semibold">Ваша оценка:</p>
                 <p className="text-4xl font-bold text-primary">{grade}</p>
                 <p className="text-muted-foreground">Процент правильных ответов: {quizScore?.toFixed(0)}%</p>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
             {nextLesson ? (
              <AlertDialogAction asChild>
                <Link href={`/courses/${course.id}/lessons/${nextLesson.id}`}>
                    К следующему уроку <ChevronRight className="ml-2 h-4 w-4" />
                </Link>
              </AlertDialogAction>
             ) : (
                <AlertDialogAction asChild>
                    <Link href="/dashboard">Вернуться на главную</Link>
                </AlertDialogAction>
             )}
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <div className="mx-auto grid w-full max-w-6xl gap-2">
        <div className="mb-4">
          <Button variant="outline" size="sm" asChild>
            <Link href="/dashboard">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Назад к панели управления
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
                <div className="flex items-center justify-between">
                  <h2 className="font-headline text-2xl font-semibold">
                    Материалы урока
                  </h2>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={toggleLanguage}
                  >
                    <Flag lang={language === 'en' ? 'ru' : 'en'} />
                    <span className="ml-2">
                      {language === 'en' ? 'Русский' : 'English'}
                    </span>
                  </Button>
                </div>
                <p className="mt-4 leading-relaxed">{textContent}</p>
                {!showQuiz && lesson.quiz.length > 0 && (
                   <Button onClick={() => setShowQuiz(true)} className="mt-4 w-full">
                        <GraduationCap className="mr-2"/>
                        Начать тест
                    </Button>
                )}
              </div>
            </CardContent>
          </Card>
          {showQuiz && !quizScore && <LessonQuiz lesson={lesson} onComplete={handleQuizComplete} />}
          <FeedbackTool course={course} lesson={lesson} />
        </div>
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Book /> Уроки курса</CardTitle>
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
                            Перейти к уроку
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
                  Предыдущий урок
                </Link>
              </Button>
            ) : <div />}
            {nextLesson && (
              <Button asChild>
                <Link href={`/courses/${course.id}/lessons/${nextLesson.id}`}>
                  Следующий урок
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
