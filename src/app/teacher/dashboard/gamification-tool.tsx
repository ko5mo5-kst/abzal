'use client';

import { useState } from 'react';
import { Award, Loader2, Sparkles } from 'lucide-react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AwardAchievementOutput } from '@/ai/flows/gamified-achievements';
import { getAchievementAward } from '@/actions/achievements';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { students } from '@/lib/data';

const gamificationSchema = z.object({
  studentId: z.string().min(1, 'Пожалуйста, выберите студента.'),
  lessonCompletionPercentage: z.number().min(0).max(100),
  teacherFeedbackScore: z.number().min(0).max(100),
  activityLevel: z.enum(['low', 'medium', 'high']),
});

type GamificationFormValues = z.infer<typeof gamificationSchema>;

export default function GamificationTool() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AwardAchievementOutput | null>(null);
  const { toast } = useToast();

  const { control, handleSubmit, watch, formState: { errors } } = useForm<GamificationFormValues>({
    resolver: zodResolver(gamificationSchema),
    defaultValues: {
      studentId: '',
      lessonCompletionPercentage: 50,
      teacherFeedbackScore: 75,
      activityLevel: 'medium',
    },
  });

  const watchedValues = watch();

  const onSubmit = async (data: GamificationFormValues) => {
    setIsLoading(true);
    setResult(null);
    const response = await getAchievementAward(data);
    if (response.success && response.data) {
      setResult(response.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'Ошибка',
        description: response.error,
      });
    }
    setIsLoading(false);
  };

  return (
    <Card id="gamification">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Award /> Инструмент геймификации
        </CardTitle>
        <CardDescription>
          Присуждайте достижения на основе успеваемости студентов.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="studentId">Студент</Label>
            <Controller
              name="studentId"
              control={control}
              render={({ field }) => (
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <SelectTrigger id="studentId">
                    <SelectValue placeholder="Выберите студента" />
                  </SelectTrigger>
                  <SelectContent>
                    {students.map((student) => (
                      <SelectItem key={student.id} value={student.id}>
                        {student.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
             {errors.studentId && <p className="text-sm text-destructive">{errors.studentId.message}</p>}
          </div>

          <div className="space-y-2">
            <Label>Завершение уроков: {watchedValues.lessonCompletionPercentage}%</Label>
            <Controller
              name="lessonCompletionPercentage"
              control={control}
              render={({ field }) => (
                <Slider
                  value={[field.value]}
                  onValueChange={(value) => field.onChange(value[0])}
                  max={100}
                  step={1}
                />
              )}
            />
          </div>

          <div className="space-y-2">
            <Label>Оценка преподавателя: {watchedValues.teacherFeedbackScore}/100</Label>
             <Controller
              name="teacherFeedbackScore"
              control={control}
              render={({ field }) => (
                <Slider
                  value={[field.value]}
                  onValueChange={(value) => field.onChange(value[0])}
                  max={100}
                  step={1}
                />
              )}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="activityLevel">Уровень активности</Label>
             <Controller
              name="activityLevel"
              control={control}
              render={({ field }) => (
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <SelectTrigger id="activityLevel">
                    <SelectValue placeholder="Выберите уровень активности" />
                  </SelectTrigger>
                  <SelectContent>
                     <SelectItem value="low">Низкий</SelectItem>
                     <SelectItem value="medium">Средний</SelectItem>
                     <SelectItem value="high">Высокий</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-4 w-4" />
            )}
            Анализировать успеваемость
          </Button>
        </form>

        {result && (
            <Card className="mt-6 bg-secondary">
                <CardHeader>
                    <CardTitle className="text-lg">
                        {result.achievementAwarded ? `🏆 Достижение присуждено!` : `🤔 В этот раз без достижений`}
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    {result.achievementAwarded && (
                        <>
                            <p className="font-semibold text-primary">{result.achievementName}</p>
                            <p className="text-sm">{result.achievementDescription}</p>
                        </>
                    )}
                    <p className="text-sm text-muted-foreground"><span className="font-medium">Причина:</span> {result.reason}</p>
                </CardContent>
            </Card>
        )}
      </CardContent>
    </Card>
  );
}
