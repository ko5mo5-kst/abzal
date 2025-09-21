'use client';

import Link from 'next/link';
import {
  Award,
  BookMarked,
  CheckCircle,
  Footprints,
  MessageSquare,
  Rocket,
  Send,
  Star,
  Loader2,
} from 'lucide-react';

import DashboardLayout from '@/components/dashboard/layout';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import {
  demoStudent,
  studentProgress,
  courses,
  achievements,
  chatMessages as initialChatMessages,
  demoTeacher
} from '@/lib/data';
import type { Student } from '@/lib/data';
import { ScrollArea } from '@/components/ui/scroll-area';
import SkillsChart from './skills-chart';
import { useState, useRef, useEffect } from 'react';
import { sendChatMessage } from '@/actions/chat';
import { useToast } from '@/hooks/use-toast';


const iconMap: { [key: string]: React.ElementType } = {
  Footprints,
  Rocket,
  Star,
};

type Message = {
    id: number;
    sender: Student;
    text: string;
    timestamp: string;
};

function ChatWidget() {
  const [messages, setMessages] = useState<Message[]>(initialChatMessages);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
        const scrollViewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (scrollViewport) {
            scrollViewport.scrollTop = scrollViewport.scrollHeight;
        }
    }
  }, [messages]);
  

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now(),
      sender: demoStudent,
      text: inputValue,
      timestamp: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    const result = await sendChatMessage({ studentName: demoStudent.name, message: userMessage.text });
    
    if(result.success && result.response) {
        const botMessage: Message = {
            id: Date.now() + 1,
            sender: demoTeacher,
            text: result.response,
            timestamp: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages(prev => [...prev, botMessage]);
    } else {
        toast({
            variant: 'destructive',
            title: "Ошибка",
            description: result.error
        })
    }
    setIsLoading(false);
  };

  return (
    <Card id="chat">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare /> Чат с преподавателем
        </CardTitle>
        <CardDescription>
          Есть вопрос? AI-ассистент готов помочь вам в любое время.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex h-[400px] flex-col">
        <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
            <div className="space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex items-end gap-2 ${msg.sender.id === demoStudent.id ? 'justify-end' : ''}`}>
                  {msg.sender.id !== demoStudent.id && (
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={msg.sender.avatarUrl} alt={msg.sender.name} />
                      <AvatarFallback>{msg.sender.name[0]}</AvatarFallback>
                    </Avatar>
                  )}
                  <div className={`max-w-xs rounded-lg p-3 ${msg.sender.id === demoStudent.id ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}>
                    <p className="text-sm">{msg.text}</p>
                    <p className={`text-xs mt-1 ${msg.sender.id === demoStudent.id ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>{msg.timestamp}</p>
                  </div>
                  {msg.sender.id === demoStudent.id && (
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={msg.sender.avatarUrl} alt={msg.sender.name} />
                      <AvatarFallback>{msg.sender.name[0]}</AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
              {isLoading && (
                 <div className="flex items-end gap-2">
                    <Avatar className="h-8 w-8">
                        <AvatarImage src={demoTeacher.avatarUrl} alt={demoTeacher.name} />
                        <AvatarFallback>{demoTeacher.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="max-w-xs rounded-lg p-3 bg-secondary">
                        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                    </div>
                </div>
              )}
            </div>
          </ScrollArea>
          <form onSubmit={handleSendMessage} className="flex items-center gap-2 border-t p-4">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Введите ваше сообщение..."
              className="flex-1"
              disabled={isLoading}
            />
            <Button type="submit" disabled={isLoading || !inputValue.trim()}>
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send />}
            </Button>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}

export default function StudentDashboardPage() {
  const studentCourses = studentProgress.filter(
    (p) => p.studentId === demoStudent.id
  );
  
  return (
    <DashboardLayout role="student">
      <div className="mx-auto grid w-full max-w-6xl gap-2">
        <h1 className="font-headline text-3xl font-semibold">
          С возвращением, {demoStudent.name}!
        </h1>
      </div>
      <div className="mx-auto grid w-full max-w-6xl items-start gap-6 md:grid-cols-[180px_1fr] lg:grid-cols-[250px_1fr]">
        <nav className="grid gap-2 text-sm text-muted-foreground">
          <Button variant="ghost" className="justify-start" asChild>
            <Link href="#my-courses">Мои курсы</Link>
          </Button>
          <Button variant="ghost" className="justify-start" asChild>
            <Link href="#progress">Обзор прогресса</Link>
          </Button>
          <Button variant="ghost" className="justify-start" asChild>
            <Link href="#achievements">Достижения</Link>
          </Button>
          <Button variant="ghost" className="justify-start" asChild>
            <Link href="#chat">Чат с преподавателем</Link>
          </Button>
        </nav>
        <div className="grid gap-6">
          <Card id="my-courses">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookMarked /> Мои курсы
              </CardTitle>
              <CardDescription>
                Продолжайте свой путь обучения.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                {studentCourses.map((progress) => {
                  const course = courses.find((c) => c.id === progress.courseId);
                  if (!course) return null;
                  return (
                    <Card key={course.id}>
                      <CardHeader>
                        <CardTitle className="font-headline text-lg">{course.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <Progress value={progress.overallProgress} className="mb-2" />
                        <p className="text-sm text-muted-foreground">
                          {progress.overallProgress}% пройдено
                        </p>
                        <Button asChild className="mt-4 w-full">
                          <Link href={`/courses/${course.id}/lessons/1`}>
                            {progress.overallProgress > 0 ? 'Продолжить' : 'Начать курс'}
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-2">
            <Card id="progress">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <CheckCircle /> Обзор прогресса
                </CardTitle>
                <CardDescription>
                  Распределение ваших навыков на основе последней активности.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <SkillsChart />
              </CardContent>
            </Card>
            <Card id="achievements">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Award /> Достижения
                </CardTitle>
                <CardDescription>
                  Ваши заработанные значки и награды.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-3 gap-4">
                {achievements.map((ach) => {
                  const Icon = iconMap[ach.icon] || Star;
                  return (
                    <div
                      key={ach.id}
                      className="flex flex-col items-center gap-2 text-center"
                    >
                      <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-primary bg-primary/10 text-primary">
                        <Icon className="h-8 w-8" />
                      </div>
                      <p className="text-sm font-medium">{ach.name}</p>
                    </div>
                  );
                })}
                 <div className="flex flex-col items-center gap-2 text-center opacity-50">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed bg-muted">
                        <Star className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <p className="text-sm font-medium text-muted-foreground">Гуру грамматики</p>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <ChatWidget />
        </div>
      </div>
    </DashboardLayout>
  );
}
