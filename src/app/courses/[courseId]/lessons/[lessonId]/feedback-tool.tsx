'use client';

import { useState } from 'react';
import { Lightbulb, Loader2 } from 'lucide-react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { getAssignmentFeedback } from '@/actions/feedback';
import type { Course, Lesson } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';

const feedbackSchema = z.object({
  assignmentText: z.string().min(10, 'Assignment must be at least 10 characters.'),
});

type FeedbackFormValues = z.infer<typeof feedbackSchema>;

export default function FeedbackTool({
  course,
  lesson,
}: {
  course: Course;
  lesson: Lesson;
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<FeedbackFormValues>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: {
      assignmentText: '',
    },
  });

  const onSubmit = async (data: FeedbackFormValues) => {
    setIsLoading(true);
    setFeedback(null);

    const input = {
      ...data,
      courseName: course.title,
      assignmentInstructions: lesson.assignmentInstructions,
    };

    const result = await getAssignmentFeedback(input);

    if (result.success) {
      setFeedback(result.feedback);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    }

    setIsLoading(false);
  };

  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Lightbulb /> Automated Feedback Tool
        </CardTitle>
        <CardDescription>
          Submit your assignment to get instant AI-powered feedback.
        </CardDescription>
        <p className="pt-2 text-sm text-muted-foreground">
          <strong>Instructions:</strong> {lesson.assignmentInstructions}
        </p>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="assignmentText"
              render={({ field }) => (
                <FormItem>
                  <Textarea
                    placeholder="Напишите свое задание здесь..."
                    className="min-h-[150px]"
                    {...field}
                  />
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              Get Feedback
            </Button>
          </form>
        </Form>
        {feedback && (
          <div className="mt-6 rounded-lg border bg-secondary p-4">
            <h3 className="font-headline font-semibold">AI Feedback:</h3>
            <p className="mt-2 whitespace-pre-wrap text-sm">{feedback}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
