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

export type Testimonial = {
  id: string;
  name: string;
  course: string;
  quote: string;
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
    title: 'A1 - Начальный уровень (Beginner)',
    level: 'A1',
    description: 'Начните свой путь с основ английского. Изучите базовую лексику и грамматику.',
    price: 25000,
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
    title: 'A2 - Элементарный (Elementary)',
    level: 'A2',
    description: 'Закрепите базовые знания. Понимайте простые предложения и часто используемые выражения.',
    price: 30000,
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
    title: 'B1 - Средний (Intermediate)',
    level: 'B1',
    description: 'Участвуйте в беседах на знакомые темы, описывайте впечатления и события.',
    price: 35000,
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
    title: 'B2 - Выше среднего (Upper-Inter.)',
    level: 'B2',
    description: 'Понимайте сложные тексты и общайтесь с достаточной степенью беглости и спонтанности.',
    price: 40000,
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
    title: 'C1 - Продвинутый (Advanced)',
    level: 'C1',
    description: 'Гибко используйте язык в социальных, академических и профессиональных целях.',
    price: 45000,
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
    title: 'C2 - В совершенстве (Proficiency)',
    level: 'C2',
    description: 'С легкостью понимайте практически все услышанное или прочитанное. Выражайтесь спонтанно.',
    price: 50000,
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
  name: 'Г-н Смит',
  avatarUrl: 'https://picsum.photos/seed/teacher1/100/100',
};

export const achievements: Achievement[] = [
  {
    id: 'ach-1',
    name: 'Первые шаги',
    description: 'Вы завершили свой первый урок!',
    icon: 'Footprints',
  },
  {
    id: 'ach-2',
    name: 'Начало положено',
    description: 'Вы начали новый курс.',
    icon: 'Rocket',
  },
];

export const chatMessages = [
  {
    id: 1,
    sender: demoStudent,
    text: 'Здравствуйте, у меня вопрос по домашнему заданию.',
    timestamp: '10:30'
  },
  {
    id: 2,
    sender: demoTeacher,
    text: 'Здравствуйте, Айзере! Конечно, спрашивайте.',
    timestamp: '10:31'
  },
  {
    id: 3,
    sender: demoStudent,
    text: 'Я не совсем поняла, как использовать Present Simple в третьем лице.',
    timestamp: '10:32'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Айзере',
    course: 'B1 - Средний (Intermediate)',
    quote: 'Замечательные преподаватели и удобная платформа! Мой английский стал значительно лучше всего за несколько месяцев. Спасибо AbzalSchool!',
    avatarUrl: 'https://picsum.photos/seed/student1/100/100',
  },
  {
    id: '2',
    name: 'Бекзат',
    course: 'A2 - Элементарный (Elementary)',
    quote: 'Раньше я боялся говорить по-английски, но здесь я преодолел языковой барьер. Уроки проходят очень интересно и динамично.',
    avatarUrl: 'https://picsum.photos/seed/student2/100/100',
  },
  {
    id: '3',
    name: 'Гаухар',
    course: 'C1 - Продвинутый (Advanced)',
    quote: 'Я готовилась к международному экзамену, и курсы в AbzalSchool мне очень помогли. Я смогла значительно улучшить свои навыки и успешно сдала тест.',
    avatarUrl: 'https://picsum.photos/seed/student3/100/100',
  },
];
