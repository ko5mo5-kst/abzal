'use client';

import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Loader2, Send } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { courses } from '@/lib/data';

const inviteSchema = z.object({
  email: z.string().email('Неверный формат email.'),
  courseId: z.string().min(1, 'Пожалуйста, выберите курс.'),
});

type InviteFormValues = z.infer<typeof inviteSchema>;

export default function InviteStudentForm() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InviteFormValues>({
    resolver: zodResolver(inviteSchema),
    defaultValues: {
      email: '',
      courseId: '',
    },
  });

  const onSubmit = async (data: InviteFormValues) => {
    setIsLoading(true);
    // Имитация отправки приглашения
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log('Inviting student:', data);

    toast({
      title: 'Приглашение отправлено',
      description: `Студент с email ${data.email} был приглашен на курс.`,
    });
    
    reset();
    setIsLoading(false);
  };

  return (
    <Card id="invite-student">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Mail /> Пригласить студента
        </CardTitle>
        <CardDescription>
          Отправьте приглашение студенту для зачисления на курс.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email">Email студента</Label>
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <Input
                  id="email"
                  type="email"
                  placeholder="student@example.com"
                  {...field}
                />
              )}
            />
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="courseId">Курс</Label>
            <Controller
              name="courseId"
              control={control}
              render={({ field }) => (
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <SelectTrigger id="courseId">
                    <SelectValue placeholder="Выберите курс" />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map((course) => (
                      <SelectItem key={course.id} value={course.id}>
                        {course.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.courseId && (
              <p className="text-sm text-destructive">
                {errors.courseId.message}
              </p>
            )}
          </div>
          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Send className="mr-2 h-4 w-4" />
            )}
            Отправить приглашение
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
