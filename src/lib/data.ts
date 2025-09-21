export type Course = {
  id: string;
  title: string;
  level: string;
  description: string;
  price: number;
  imageUrl: string;
  lessons: Lesson[];
};

export type Lesson = {
  id: string;
  title: string;
  videoUrl: string;
  textContent: string;
  assignmentInstructions: string;
};

export type Student = {
  id: string;
  name: string;
  avatarUrl: string;
};

export type StudentProgress = {
  studentId: string;
  courseId: string;
  completedLessons: string[];
  overallProgress: number;
};

export type Achievement = {
  id: string;
  name: string;
  description: string;
  icon: any; // Lucide icon component
};


export const courses: Course[] = [
  {
    id: '1',
    title: 'English A1 - Beginner',
    level: 'A1',
    description: 'Start your journey with the basics of English. Learn essential vocabulary and grammar.',
    price: 15000,
    imageUrl: 'https://picsum.photos/seed/a1/400/250',
    lessons: [
      {
        id: '1',
        title: 'Урок 1: Приветствия и знакомства',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        textContent: 'В этом уроке вы выучите основные фразы для приветствия и знакомства на английском языке. Мы рассмотрим такие фразы, как "Hello", "My name is...", "Nice to meet you". Практикуйтесь в произношении и использовании этих фраз в диалогах.',
        assignmentInstructions: 'Напишите короткий диалог, в котором два человека знакомятся друг с другом. Используйте фразы, изученные в уроке.',
      },
      {
        id: '2',
        title: 'Урок 2: Алфавит и числа',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        textContent: 'Изучение алфавита и чисел от 1 до 20. Этот урок поможет вам заложить основу для дальнейшего изучения языка.',
        assignmentInstructions: 'Напишите свое имя и возраст, используя английские буквы и слова для чисел.',
      },
    ],
  },
  {
    id: '2',
    title: 'English A2 - Elementary',
    level: 'A2',
    description: 'Build on your basic knowledge. Understand simple sentences and frequently used expressions.',
    price: 20000,
    imageUrl: 'https://picsum.photos/seed/a2/400/250',
    lessons: [
      {
        id: '1',
        title: 'Урок 1: Простое настоящее время',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        textContent: 'Разбираем правила использования Present Simple для описания привычек, рутин и фактов.',
        assignmentInstructions: 'Напишите 5 предложений о своем обычном дне, используя Present Simple.',
      },
    ],
  },
  {
    id: '3',
    title: 'English B1 - Intermediate',
    level: 'B1',
    description: 'Engage in conversations on familiar topics and describe experiences and events.',
    price: 25000,
    imageUrl: 'https://picsum.photos/seed/b1/400/250',
    lessons: [
      {
        id: '1',
        title: 'Урок 1: Прошедшее время',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        textContent: 'Изучаем Past Simple для описания событий в прошлом.',
        assignmentInstructions: 'Напишите короткий рассказ о своих прошлых выходных.',
      },
    ],
  },
  {
    id: '4',
    title: 'English B2 - Upper-Intermediate',
    level: 'B2',
    description: 'Understand complex texts and interact with a degree of fluency and spontaneity.',
    price: 30000,
    imageUrl: 'https://picsum.photos/seed/b2/400/250',
    lessons: [
      {
        id: '1',
        title: 'Урок 1: Условные предложения',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        textContent: 'Разбираем типы условных предложений и их использование.',
        assignmentInstructions: 'Придумайте 3 примера на каждый тип условных предложений.',
      },
    ],
  },
  {
    id: '5',
    title: 'English C1 - Advanced',
    level: 'C1',
    description: 'Use language flexibly for social, academic, and professional purposes.',
    price: 35000,
    imageUrl: 'https://picsum.photos/seed/c1/400/250',
    lessons: [
      {
        id: '1',
        title: 'Урок 1: Продвинутая лексика',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        textContent: 'Расширяем словарный запас идиомами и сложными выражениями.',
        assignmentInstructions: 'Напишите эссе, используя не менее 10 новых идиом.',
      },
    ],
  },
  {
    id: '6',
    title: 'English C2 - Proficient',
    level: 'C2',
    description: 'Understand with ease virtually everything heard or read. Express yourself spontaneously.',
    price: 40000,
    imageUrl: 'https://picsum.photos/seed/c2/400/250',
    lessons: [
      {
        id: '1',
        title: 'Урок 1: Нюансы языка',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        textContent: 'Изучаем тонкости английского языка, стилистические приемы и регистры общения.',
        assignmentInstructions: 'Проанализируйте речь известного спикера и опишите использованные им стилистические приемы.',
      },
    ],
  },
];

export const students: Student[] = [
  {
    id: 'student-1',
    name: 'Айзере',
    avatarUrl: 'https://picsum.photos/seed/student1/100/100',
  },
  {
    id: 'student-2',
    name: 'Бекзат',
    avatarUrl: 'https://picsum.photos/seed/student2/100/100',
  },
  {
    id: 'student-3',
    name: 'Гаухар',
    avatarUrl: 'https://picsum.photos/seed/student3/100/100',
  },
];

export const studentProgress: StudentProgress[] = [
  {
    studentId: 'student-1',
    courseId: '1',
    completedLessons: ['1'],
    overallProgress: 50,
  },
  {
    studentId: 'student-1',
    courseId: '2',
    completedLessons: [],
    overallProgress: 10,
  },
  {
    studentId: 'student-2',
    courseId: '1',
    completedLessons: ['1', '2'],
    overallProgress: 100,
  },
  {
    studentId: 'student-3',
    courseId: '3',
    completedLessons: [],
    overallProgress: 25,
  },
];

export const demoStudent = students[0];
export const demoTeacher = {
  id: 'teacher-1',
  name: 'Mr. Smith',
  avatarUrl: 'https://picsum.photos/seed/teacher1/100/100',
};

export const achievements: Achievement[] = [
  {
    id: 'ach-1',
    name: 'First Steps',
    description: 'Completed your first lesson!',
    icon: 'Footprints',
  },
  {
    id: 'ach-2',
    name: 'Course Starter',
    description: 'Started a new course.',
    icon: 'Rocket',
  },
];

export const chatMessages = [
  {
    id: 1,
    sender: demoStudent,
    text: 'Здравствуйте, у меня вопрос по домашнему заданию.',
    timestamp: '10:30 AM'
  },
  {
    id: 2,
    sender: demoTeacher,
    text: 'Здравствуйте, Айзере! Конечно, спрашивайте.',
    timestamp: '10:31 AM'
  },
  {
    id: 3,
    sender: demoStudent,
    text: 'Я не совсем поняла, как использовать Present Simple в третьем лице.',
    timestamp: '10:32 AM'
  }
]
