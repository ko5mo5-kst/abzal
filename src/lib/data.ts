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
  textContentEn: string;
  textContentRu: string;
  assignmentInstructions: string;
  quiz: QuizQuestion[];
};

export type QuizQuestion = {
  id: string;
  question: string;
  options: {
    id: string;
    text: string;
  }[];
  correctOptionId: string;
  explanation: string;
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
    imageUrl: 'https://i.pinimg.com/736x/09/ad/f5/09adf556eef02c6c7c1e41e1da9891aa.jpg',
    lessons: [
      {
        id: '1',
        title: 'Урок 1: Приветствия и знакомства',
        videoUrl: 'https://www.youtube.com/embed/videoseries?list=PL43A67A39556B7A6F',
        textContentEn: 'In this lesson, you will learn basic phrases for greetings and introductions in English. We will cover phrases like "Hello", "My name is...", and "Nice to meet you". Practice your pronunciation and use these phrases in dialogues.',
        textContentRu: 'В этом уроке вы выучите основные фразы для приветствия и знакомства на английском языке. Мы рассмотрим такие фразы, как "Hello", "My name is...", "Nice to meet you". Практикуйтесь в произношении и использовании этих фраз в диалогах.',
        assignmentInstructions: 'Напишите короткий диалог, в котором два человека знакомятся друг с другом. Используйте фразы, изученные в уроке.',
        quiz: [
          {
            id: 'q1',
            question: 'How do you say "Привет" in English?',
            options: [
              { id: '1', text: 'Goodbye' },
              { id: '2', text: 'Hello' },
              { id: '3', text: 'Thank you' },
              { id: '4', text: 'Sorry' },
            ],
            correctOptionId: '2',
            explanation: '"Hello" is the standard English greeting, similar to "Привет".',
          },
          {
            id: 'q2',
            question: 'What is a common response to "Nice to meet you"?',
            options: [
              { id: '1', text: 'My name is...' },
              { id: '2', text: 'I am fine' },
              { id: '3', text: 'Nice to meet you too' },
              { id: '4', text: 'How are you?' },
            ],
            correctOptionId: '3',
            explanation: '"Nice to meet you too" is a polite and common way to respond when someone says they are pleased to meet you.',
          },
          {
            id: 'q3',
            question: 'Which phrase means "Как дела?"?',
            options: [
              { id: '1', text: 'What is your name?' },
              { id: '2', text: 'Where are you from?' },
              { id: '3', text: 'How old are you?' },
              { id: '4', text: 'How are you?' },
            ],
            correctOptionId: '4',
            explanation: '"How are you?" is the direct translation for "Как дела?".',
          },
          {
            id: 'q4',
            question: 'How do you introduce yourself?',
            options: [
              { id: '1', text: 'Your name is...' },
              { id: '2', text: 'This is...' },
              { id: '3', text: 'My name is...' },
              { id: '4', text: 'He is...' },
            ],
            correctOptionId: '3',
            explanation: 'To introduce yourself, you should say "My name is..." followed by your name.',
          },
          {
            id: 'q5',
            question: 'What does "Goodbye" mean?',
            options: [
              { id: '1', text: 'Спасибо' },
              { id: '2', text: 'Пожалуйста' },
              { id: '3', text: 'До свидания' },
              { id: '4', text: 'Извините' },
            ],
            correctOptionId: '3',
            explanation: '"Goodbye" is used when you are leaving, and it means "До свидания".',
          },
        ],
      },
      {
        id: '2',
        title: 'Урок 2: Алфавит и числа',
        videoUrl: 'https://www.youtube.com/embed/videoseries?list=PL43A67A39556B7A6F',
        textContentEn: 'Learning the alphabet and numbers from 1 to 20. This lesson will help you build a foundation for further language learning.',
        textContentRu: 'Изучение алфавита и чисел от 1 до 20. Этот урок поможет вам заложить основу для дальнейшего изучения языка.',
        assignmentInstructions: 'Напишите свое имя и возраст, используя английские буквы и слова для чисел.',
        quiz: [],
      },
    ],
  },
  {
    id: '2',
    title: 'A2 - Элементарный (Elementary)',
    level: 'A2',
    description: 'Закрепите базовые знания. Понимайте простые предложения и часто используемые выражения.',
    price: 30000,
    imageUrl: 'https://i.pinimg.com/736x/09/ad/f5/09adf556eef02c6c7c1e41e1da9891aa.jpg',
    lessons: [
      {
        id: '1',
        title: 'Урок 1: Простое настоящее время',
        videoUrl: 'https://www.youtube.com/embed/videoseries?list=PL43A67A39556B7A6F',
        textContentEn: 'We are covering the rules for using Present Simple to describe habits, routines, and facts.',
        textContentRu: 'Разбираем правила использования Present Simple для описания привычек, рутин и фактов.',
        assignmentInstructions: 'Напишите 5 предложений о своем обычном дне, используя Present Simple.',
        quiz: [],
      },
    ],
  },
  {
    id: '3',
    title: 'B1 - Средний (Intermediate)',
    level: 'B1',
    description: 'Участвуйте в беседах на знакомые темы, описывайте впечатления и события.',
    price: 35000,
    imageUrl: 'https://i.pinimg.com/736x/09/ad/f5/09adf556eef02c6c7c1e41e1da9891aa.jpg',
    lessons: [
      {
        id: '1',
        title: 'Урок 1: Прошедшее время',
        videoUrl: 'https://www.youtube.com/embed/videoseries?list=PL43A67A39556B7A6F',
        textContentEn: 'Learning Past Simple for describing events in the past.',
        textContentRu: 'Изучаем Past Simple для описания событий в прошлом.',
        assignmentInstructions: 'Напишите короткий рассказ о своих прошлых выходных.',
        quiz: [],
      },
    ],
  },
  {
    id: '4',
    title: 'B2 - Выше среднего (Upper-Inter.)',
    level: 'B2',
    description: 'Понимайте сложные тексты и общайтесь с достаточной степенью беглости и спонтанности.',
    price: 40000,
    imageUrl: 'https://i.pinimg.com/736x/09/ad/f5/09adf556eef02c6c7c1e41e1da9891aa.jpg',
    lessons: [
      {
        id: '1',
        title: 'Урок 1: Условные предложения',
        videoUrl: 'https://www.youtube.com/embed/videoseries?list=PL43A67A39556B7A6F',
        textContentEn: 'We are covering types of conditional sentences and their usage.',
        textContentRu: 'Разбираем типы условных предложений и их использование.',
        assignmentInstructions: 'Придумайте 3 примера на каждый тип условных предложений.',
        quiz: [],
      },
    ],
  },
  {
    id: '5',
    title: 'C1 - Продвинутый (Advanced)',
    level: 'C1',
    description: 'Гибко используйте язык в социальных, академических и профессиональных целях.',
    price: 45000,
    imageUrl: 'https://i.pinimg.com/736x/09/ad/f5/09adf556eef02c6c7c1e41e1da9891aa.jpg',
    lessons: [
      {
        id: '1',
        title: 'Урок 1: Продвинутая лексика',
        videoUrl: 'https://www.youtube.com/embed/videoseries?list=PL43A67A39556B7A6F',
        textContentEn: 'Expanding vocabulary with idioms and complex expressions.',
        textContentRu: 'Расширяем словарный запас идиомами и сложными выражениями.',
        assignmentInstructions: 'Напишите эссе, используя не менее 10 новых идиом.',
        quiz: [],
      },
    ],
  },
  {
    id: '6',
    title: 'C2 - В совершенстве (Proficiency)',
    level: 'C2',
    description: 'С легкостью понимайте практически все услышанное или прочитанное. Выражайтесь спонтанно.',
    price: 50000,
    imageUrl: 'https://i.pinimg.com/736x/09/ad/f5/09adf556eef02c6c7c1e41e1da9891aa.jpg',
    lessons: [
      {
        id: '1',
        title: 'Урок 1: Нюансы языка',
        videoUrl: 'https://www.youtube.com/embed/videoseries?list=PL43A67A39556B7A6F',
        textContentEn: 'Studying the subtleties of the English language, stylistic devices, and registers of communication.',
        textContentRu: 'Изучаем тонкости английского языка, стилистические приемы и регистры общения.',
        assignmentInstructions: 'Проанализируйте речь известного спикера и опишите использованные им стилистические приемы.',
        quiz: [],
      },
    ],
  },
];

export const students: Student[] = [
  {
    id: 'student-1',
    name: 'Артём',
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
  name: 'Абзал',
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
    text: 'Здравствуйте, Артём! Конечно, спрашивайте.',
    timestamp: '10:31'
  },
  {
    id: 3,
    sender: demoStudent,
    text: 'Я не совсем понял, как использовать Present Simple в третьем лице.',
    timestamp: '10:32'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Артём',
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
