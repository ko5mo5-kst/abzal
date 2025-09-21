import Link from 'next/link';
import {
  Award,
  BookMarked,
  CheckCircle,
  Footprints,
  MessageSquare,
  Rocket,
  Star,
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
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
} from 'recharts';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import {
  demoStudent,
  studentProgress,
  courses,
  achievements,
  chatMessages,
  demoTeacher,
} from '@/lib/data';
import { ScrollArea } from '@/components/ui/scroll-area';

const chartData = [
  { metric: 'Vocabulary', value: 80, fullMark: 100 },
  { metric: 'Grammar', value: 92, fullMark: 100 },
  { metric: 'Listening', value: 75, fullMark: 100 },
  { metric: 'Speaking', value: 85, fullMark: 100 },
  { metric: 'Reading', value: 95, fullMark: 100 },
];

const chartConfig = {
  value: {
    label: 'Value',
  },
  'English A1': {
    label: 'English A1',
    color: 'hsl(var(--chart-1))',
  },
};

const iconMap: { [key: string]: React.ElementType } = {
  Footprints,
  Rocket,
  Star,
};

export default function StudentDashboardPage() {
  const studentCourses = studentProgress.filter(
    (p) => p.studentId === demoStudent.id
  );
  
  return (
    <DashboardLayout role="student">
      <div className="mx-auto grid w-full max-w-6xl gap-2">
        <h1 className="font-headline text-3xl font-semibold">
          Welcome back, {demoStudent.name}!
        </h1>
      </div>
      <div className="mx-auto grid w-full max-w-6xl items-start gap-6 md:grid-cols-[180px_1fr] lg:grid-cols-[250px_1fr]">
        <nav className="grid gap-4 text-sm text-muted-foreground">
          <Link href="#my-courses" className="font-semibold text-primary">
            My Courses
          </Link>
          <Link href="#progress">Progress Overview</Link>
          <Link href="#achievements">Achievements</Link>
          <Link href="#chat">Chat with Teacher</Link>
        </nav>
        <div className="grid gap-6">
          <Card id="my-courses">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookMarked /> My Courses
              </CardTitle>
              <CardDescription>
                Continue your learning journey.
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
                          {progress.overallProgress}% complete
                        </p>
                        <Button asChild className="mt-4 w-full">
                          <Link href={`/courses/${course.id}/lessons/1`}>
                            {progress.overallProgress > 0 ? 'Continue' : 'Start Course'}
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
                    <CheckCircle /> Progress Overview
                </CardTitle>
                <CardDescription>
                  Your skill distribution based on recent activity.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={chartConfig}
                  className="mx-auto aspect-square max-h-[250px]"
                >
                  <RadarChart data={chartData}>
                    <ChartTooltip
                      cursor={false}
                      content={<ChartTooltipContent indicator="line" />}
                    />
                    <PolarAngleAxis dataKey="metric" />
                    <PolarGrid />
                    <Radar
                      dataKey="value"
                      fill="var(--color-English A1)"
                      fillOpacity={0.6}
                      dot={{
                        r: 4,
                        fillOpacity: 1,
                      }}
                    />
                  </RadarChart>
                </ChartContainer>
              </CardContent>
            </Card>
            <Card id="achievements">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Award /> Achievements
                </CardTitle>
                <CardDescription>
                  Your earned badges and rewards.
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
                    <p className="text-sm font-medium text-muted-foreground">Grammar Guru</p>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <Card id="chat">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><MessageSquare /> Chat with Teacher</CardTitle>
                <CardDescription>
                  Have a question? Ask your teacher directly.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex h-[400px] flex-col">
                  <ScrollArea className="flex-1 p-4">
                    <div className="space-y-4">
                    {chatMessages.map((msg) => (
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
                    </div>
                  </ScrollArea>
                  <div className="flex items-center gap-2 border-t p-4">
                    <Input placeholder="Type your message..." className="flex-1" />
                    <Button>Send</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
