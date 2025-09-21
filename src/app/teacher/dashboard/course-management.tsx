'use client';

import { useEffect, useState } from 'react';
import { BookMarked, Edit, PlusCircle, Trash2, MoreVertical } from 'lucide-react';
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
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
  } from "@/components/ui/alert-dialog"
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { courses as initialCourses } from '@/lib/data';
import type { Course } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';


type CourseWithStudentCount = Course & { studentCount: number };

export default function CourseManagement() {
  const [courses, setCourses] = useState<CourseWithStudentCount[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    // Generate random student counts only once on the client-side
    const coursesWithCounts = initialCourses.map(course => ({
        ...course,
        studentCount: Math.floor(Math.random() * 20) + 5
    }));
    setCourses(coursesWithCounts);
  }, []);

  const handleDeleteCourse = (courseId: string) => {
    // Эта функция будет только имитировать удаление в состоянии компонента,
    // так как мы не можем изменять статический файл `lib/data.ts`.
    setCourses(courses.filter(course => course.id !== courseId));
    toast({
        title: "Курс удален",
        description: "Курс был успешно удален (симуляция).",
        variant: "destructive"
    });
  };

  const handleEditCourse = (courseId: string) => {
    // В реальном приложении здесь был бы переход на страницу редактирования
    toast({
        title: "Редактирование",
        description: `Переход к редактированию курса ${courseId} (не реализовано).`,
    });
  };
  
  const handleAddCourse = () => {
    // В реальном приложении здесь был бы переход на страницу создания курса
     toast({
        title: "Добавление курса",
        description: "Переход к форме создания нового курса (не реализовано).",
    });
  }

  return (
    <Card id="courses">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle className="flex items-center gap-2">
            <BookMarked /> Управление курсами
            </CardTitle>
            <CardDescription>
            Редактируйте, добавляйте или удаляйте учебные курсы.
            </CardDescription>
        </div>
        <Button onClick={handleAddCourse}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Добавить курс
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Название курса</TableHead>
              <TableHead>Уровень</TableHead>
              <TableHead>Цена (₸)</TableHead>
              <TableHead>Кол-во студентов</TableHead>
              <TableHead className="text-right">Действия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {courses.map((course) => (
              <TableRow key={course.id}>
                <TableCell className="font-medium">{course.title}</TableCell>
                <TableCell>
                  <Badge variant="outline">{course.level}</Badge>
                </TableCell>
                <TableCell>{course.price.toLocaleString('kk-KZ')}</TableCell>
                <TableCell>{course.studentCount}</TableCell>
                <TableCell className="text-right">
                <AlertDialog>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Открыть меню</span>
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEditCourse(course.id)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Редактировать
                        </DropdownMenuItem>
                        <AlertDialogTrigger asChild>
                            <DropdownMenuItem className="text-destructive focus:text-destructive">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Удалить
                            </DropdownMenuItem>
                        </AlertDialogTrigger>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                        <AlertDialogTitle>Вы уверены?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Это действие невозможно отменить. Курс будет удален навсегда.
                        </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                        <AlertDialogCancel>Отмена</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDeleteCourse(course.id)}>
                            Удалить
                        </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                 </AlertDialog>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
