import { Users, Percent, Activity } from 'lucide-react';

import DashboardLayout from '@/components/dashboard/layout';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { courses, students, studentProgress } from '@/lib/data';
import GamificationTool from './gamification-tool';
import InviteStudentForm from './invite-student-form';
import CourseManagement from './course-management';

export default function TeacherDashboardPage() {
  return (
    <DashboardLayout role="teacher">
      <div className="mx-auto grid w-full max-w-6xl gap-2">
        <h1 className="font-headline text-3xl font-semibold">
          Панель преподавателя
        </h1>
      </div>
      <div className="mx-auto grid w-full max-w-6xl items-start gap-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Всего студентов
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{students.length}</div>
              <p className="text-xs text-muted-foreground">
                Активны на ваших курсах
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Среднее завершение
              </CardTitle>
              <Percent className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {Math.round(
                  studentProgress.reduce((acc, p) => acc + p.overallProgress, 0) /
                    studentProgress.length
                )}
                %
              </div>
              <p className="text-xs text-muted-foreground">
                По всем курсам
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Активные курсы</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{courses.length}</div>
              <p className="text-xs text-muted-foreground">
                Опубликованы и доступны
              </p>
            </CardContent>
          </Card>
        </div>

        <CourseManagement />

        <div className="grid gap-6 lg:grid-cols-2">
          <InviteStudentForm />
          <GamificationTool />
        </div>

        <Card id="students">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Users /> Прогресс студентов</CardTitle>
              <CardDescription>
                Обзор успеваемости студентов.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Студент</TableHead>
                    <TableHead>Курс</TableHead>
                    <TableHead className="text-right">Прогресс</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {studentProgress.map((p) => {
                    const student = students.find((s) => s.id === p.studentId);
                    const course = courses.find((c) => c.id === p.courseId);
                    if (!student || !course) return null;

                    return (
                      <TableRow key={`${p.studentId}-${p.courseId}`}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={student.avatarUrl} />
                              <AvatarFallback>{student.name[0]}</AvatarFallback>
                            </Avatar>
                            <span>{student.name}</span>
                          </div>
                        </TableCell>
                        <TableCell>{course.title}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <span>{p.overallProgress}%</span>
                            <Progress
                              value={p.overallProgress}
                              className="w-24"
                            />
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        
      </div>
    </DashboardLayout>
  );
}
