'use client';

import { useEffect, useState } from 'react';
import { BookMarked, Edit, PlusCircle, Trash2, MoreVertical, Loader2 } from 'lucide-react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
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
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
  } from "@/components/ui/dialog"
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
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';


type CourseWithStudentCount = Course & { studentCount: number };

const courseSchema = z.object({
    id: z.string().optional(),
    title: z.string().min(3, 'Название должно содержать не менее 3 символов.'),
    level: z.string().min(1, 'Уровень обязателен.'),
    price: z.coerce.number().min(0, 'Цена не может быть отрицательной.'),
    description: z.string().min(10, 'Описание должно содержать не менее 10 символов.'),
});

type CourseFormValues = z.infer<typeof courseSchema>;

export default function CourseManagement() {
  const [courses, setCourses] = useState<CourseWithStudentCount[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<CourseFormValues | null>(null);
  const { toast } = useToast();

  const form = useForm<CourseFormValues>({
    resolver: zodResolver(courseSchema),
    defaultValues: {
      title: '',
      level: '',
      price: 0,
      description: '',
    },
  });

  useEffect(() => {
    // Generate random student counts only once on the client-side
    const coursesWithCounts = initialCourses.map(course => ({
        ...course,
        studentCount: Math.floor(Math.random() * 20) + 5
    }));
    setCourses(coursesWithCounts);
  }, []);

  const handleDeleteCourse = (courseId: string) => {
    setCourses(courses.filter(course => course.id !== courseId));
    toast({
        title: "Курс удален",
        description: "Курс был успешно удален (симуляция).",
        variant: "destructive"
    });
  };

  const handleEditCourse = (course: CourseWithStudentCount) => {
    setEditingCourse(course);
    form.reset({
        id: course.id,
        title: course.title,
        level: course.level,
        price: course.price,
        description: course.description
    });
    setIsDialogOpen(true);
  };
  
  const handleAddCourse = () => {
    setEditingCourse(null);
    form.reset({
        title: '',
        level: '',
        price: 0,
        description: '',
    });
    setIsDialogOpen(true);
  }

  const onSubmit = (data: CourseFormValues) => {
    if (editingCourse) {
      // Редактирование
      setCourses(courses.map(c => c.id === editingCourse.id ? { ...c, ...data } : c));
      toast({
        title: "Курс обновлен",
        description: `Курс "${data.title}" был успешно обновлен.`,
      });
    } else {
      // Добавление
      const newCourse: CourseWithStudentCount = {
        ...data,
        id: `course-${Date.now()}`,
        imageUrl: `https://picsum.photos/seed/${Date.now()}/400/250`,
        lessons: [],
        studentCount: 0,
      };
      setCourses([...courses, newCourse]);
      toast({
        title: "Курс добавлен",
        description: `Курс "${data.title}" был успешно создан.`,
      });
    }
    setIsDialogOpen(false);
  };


  return (
    <>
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
                          <DropdownMenuItem onClick={() => handleEditCourse(course)}>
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
      
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{editingCourse ? 'Редактировать курс' : 'Добавить новый курс'}</DialogTitle>
            <DialogDescription>
                {editingCourse ? 'Внесите изменения в информацию о курсе.' : 'Заполните информацию о новом курсе.'}
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Название курса</FormLabel>
                    <FormControl>
                      <Input placeholder="Например, A1 - Начальный уровень" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="level"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Уровень</FormLabel>
                    <FormControl>
                      <Input placeholder="Например, A1" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Цена (₸)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="Например, 25000" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Описание</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Краткое описание курса..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button type="submit" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Сохранить
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </>
  );
}
