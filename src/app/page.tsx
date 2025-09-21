'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Heart,
  Mail,
  MapPin,
  Phone,
  Star,
  Users,
  Clock,
  Award,
} from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

import { courses, testimonials, demoTeacher } from '@/lib/data';
import type { Course } from '@/lib/data';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Header from '@/components/layout/header';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';

const advantages = [
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Индивидуальный подход',
    description: 'Мы подбираем программу обучения под ваши цели и уровень.',
  },
  {
    icon: <GraduationCap className="h-8 w-8 text-primary" />,
    title: 'Опытные преподаватели',
    description:
      'Наши педагоги - носители языка и сертифицированные специалисты.',
  },
  {
    icon: <Star className="h-8 w-8 text-primary" />,
    title: 'Гарантия результата',
    description:
      'Мы уверены в нашей методике и гарантируем достижение поставленных целей.',
  },
  {
    icon: <Heart className="h-8 w-8 text-primary" />,
    title: 'Гибкий график',
    description:
      'Занимайтесь в удобное для вас время, онлайн или в нашем центре.',
  },
];


function CourseDetailModal({ course, isOpen, onOpenChange, onShowContactForm }: { course: Course | null, isOpen: boolean, onOpenChange: (open: boolean) => void, onShowContactForm: () => void }) {
    if (!course) return null;
  
    return (
      <Dialog open={isOpen} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <Badge variant="outline" className="w-fit mb-2">{course.level}</Badge>
            <DialogTitle className="font-headline text-3xl">{course.title}</DialogTitle>
            <DialogDescription>{course.description}</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
              <div>
                  <Image
                    src={course.imageUrl}
                    width={400}
                    height={250}
                    alt={course.title}
                    data-ai-hint="language learning"
                    className="rounded-lg object-cover w-full aspect-video"
                  />
              </div>
              <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Что вас ждет на курсе:</h3>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                        <li>Интерактивные занятия с носителем языка</li>
                        <li>Доступ к онлайн-платформе 24/7</li>
                        <li>Разговорные клубы и практические задания</li>
                        <li>Персональная обратная связь от преподавателя</li>
                    </ul>
                  </div>
                  <Separator />
                 <div className="flex items-center gap-4">
                    <Clock className="h-5 w-5 text-primary" />
                    <p><strong>Длительность:</strong> 3 месяца (24 занятия)</p>
                 </div>
                 <div className="flex items-center gap-4">
                    <Award className="h-5 w-5 text-primary" />
                    <p><strong>По окончании:</strong> Сертификат</p>
                 </div>
                 <Separator />
                 <div className="flex items-center gap-3">
                     <Avatar>
                        <AvatarImage src={demoTeacher.avatarUrl} alt={demoTeacher.name} />
                        <AvatarFallback>{demoTeacher.name[0]}</AvatarFallback>
                     </Avatar>
                     <div>
                         <p className="font-semibold">Преподаватель</p>
                         <p className="text-sm text-muted-foreground">{demoTeacher.name}</p>
                     </div>
                 </div>
              </div>
          </div>
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <div className="flex-1 text-left">
                <p className="text-2xl font-bold">{course.price.toLocaleString('kk-KZ')} ₸</p>
            </div>
            <Button variant="outline" onClick={() => { onOpenChange(false); onShowContactForm(); }}>
                Обратная связь
            </Button>
            <Button asChild>
                <Link href="/dashboard">Записаться на курс</Link>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
}

function ContactModal({ isOpen, onOpenChange }: { isOpen: boolean, onOpenChange: (open: boolean) => void }) {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Здесь может быть логика отправки данных
        onOpenChange(false);
    }
    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <Card className="border-0 shadow-none">
                    <CardHeader>
                        <CardTitle>Запись на пробный урок</CardTitle>
                        <CardDescription>
                            Оставьте свои данные, и мы свяжемся с вами для подтверждения.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <Input placeholder="Имя" required />
                            <Input placeholder="Фамилия" required />
                            <Input type="tel" placeholder="Номер телефона" required />
                            <Button type="submit" className="w-full">
                                Запросить звонок
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </DialogContent>
      </Dialog>
    )
}

export default function Home() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const handleDetailsClick = (course: Course) => {
    setSelectedCourse(course);
    setIsCourseModalOpen(true);
  };
  
  const handleShowContactForm = () => {
    setIsContactModalOpen(true);
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1">
        <section className="relative w-full py-20 md:py-32 lg:py-40">
          <div className="absolute inset-0 z-[-1]">
            <Image
              src="https://picsum.photos/seed/hero-video/1920/1080"
              alt="Фоновое изображение"
              fill
              className="object-cover"
              priority
              data-ai-hint="learning education"
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>
          <div className="container px-4 text-center text-primary-foreground md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                  Откройте мир английского с AbzalSchool
                </h1>
                <p className="mx-auto max-w-[700px] text-lg text-primary-foreground/90 md:text-xl">
                  Интерактивные уроки, AI-обратная связь и персональные планы
                  обучения для свободного владения английским.
                </p>
              </div>
              <div className="flex flex-col gap-4 min-[400px]:flex-row">
                <Button asChild size="lg" className="group">
                  <Link href="/dashboard">
                    Начать обучение
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button onClick={handleShowContactForm} size="lg" variant="secondary">
                  Записаться на пробный урок
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container grid items-center gap-6 px-4 md:px-6 lg:grid-cols-2 lg:gap-10">
            <div className="space-y-4">
              <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
                О Нас
              </div>
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Ваш путь к свободному английскому начинается здесь
              </h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                В AbzalSchool мы верим, что изучение языка — это увлекательное
                путешествие. Наша миссия — предоставить качественное и доступное
                образование, используя современные методики и технологии. С
                опытом более 5 лет, мы помогли сотням студентов в Костанае и за
                его пределами достичь своих целей.
              </p>
            </div>
            <div className="flex items-center justify-center">
              <Image
                src="https://picsum.photos/seed/about/550/310"
                width={550}
                height={310}
                alt="О школе"
                data-ai-hint="classroom students"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full"
              />
            </div>
          </div>
        </section>

        <section
          id="courses"
          className="w-full bg-secondary py-12 md:py-24 lg:py-32"
        >
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
                  Наши курсы
                </div>
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
                  Подберите идеальный курс для себя
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  От новичка до профессионала, наши курсы разработаны для
                  достижения свободы в общении. Цены указаны в казахстанских
                  тенге (₸).
                </p>
              </div>
            </div>
            <div className="mx-auto grid grid-cols-1 gap-6 py-12 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <Card
                  key={course.id}
                  className="flex flex-col transform transition-transform duration-300 hover:scale-105 hover:shadow-xl"
                >
                  <CardHeader>
                    <div className="mb-4">
                      <Image
                        src={course.imageUrl}
                        width={400}
                        height={250}
                        alt={course.title}
                        data-ai-hint="english learning"
                        className="rounded-lg object-cover w-full aspect-video"
                      />
                    </div>
                    <CardTitle className="font-headline">
                      {course.title}
                    </CardTitle>
                    <Badge variant="outline">{course.level}</Badge>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <p className="mb-4 text-muted-foreground flex-1">
                      {course.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <p className="text-2xl font-bold">
                        {course.price.toLocaleString('kk-KZ')} ₸ 
                      </p>
                      <Button onClick={() => handleDetailsClick(course)}>
                        <BookOpen className="mr-2 h-4 w-4" />
                        Подробнее
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="advantages" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
                  Преимущества
                </div>
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
                  Почему выбирают нас
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Мы создали идеальные условия для вашего роста и развития в
                  изучении английского языка.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 py-12 sm:grid-cols-2 md:gap-12 lg:max-w-none">
              {advantages.map((adv) => (
                <div key={adv.title} className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    {adv.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{adv.title}</h3>
                    <p className="text-muted-foreground">{adv.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="testimonials"
          className="w-full bg-secondary py-12 md:py-24 lg:py-32"
        >
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
                  Отзывы
                </div>
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
                  Истории успеха наших студентов
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Узнайте, как AbzalSchool помогла нашим ученикам достичь
                  свободного владения английским.
                </p>
              </div>
            </div>
            <div className="mx-auto max-w-4xl py-12">
              <Carousel
                opts={{
                  align: 'start',
                  loop: true,
                }}
                className="w-full"
              >
                <CarouselContent>
                  {testimonials.map((testimonial) => (
                    <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/1">
                       <div className="p-1">
                          <Card>
                            <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                              <Avatar className="mb-4 h-20 w-20">
                                <AvatarImage
                                  src={testimonial.avatarUrl}
                                  alt={testimonial.name}
                                />
                                <AvatarFallback>
                                  {testimonial.name[0]}
                                </AvatarFallback>
                              </Avatar>
                              <p className="mb-4 text-lg italic text-muted-foreground">
                                &quot;{testimonial.quote}&quot;
                              </p>
                              <p className="font-semibold">{testimonial.name}</p>
                              <p className="text-sm text-muted-foreground">
                                {testimonial.course}
                              </p>
                            </CardContent>
                          </Card>
                       </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="hidden sm:flex" />
                <CarouselNext className="hidden sm:flex" />
              </Carousel>
            </div>
          </div>
        </section>

        <section id="contacts" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container grid items-center gap-8 px-4 md:px-6 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-4">
              <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
                Контакты
              </div>
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                Свяжитесь с нами
              </h2>
              <p className="text-muted-foreground">
                Оставьте заявку, и мы свяжемся с вами, чтобы обсудить детали
                вашего обучения.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Phone className="h-5 w-5 text-primary" />
                  <span>+7 (7142) 99-99-99</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-5 w-5 text-primary" />
                  <span>hello@abzalschool.kz</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span>г. Костанай, ул. Абая, 28</span>
                </div>
              </div>
            </div>
            <Card>
              <CardHeader>
                <CardTitle>Форма обратной связи</CardTitle>
                <CardDescription>
                  Заполните форму, чтобы записаться на пробный урок.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <Input placeholder="Ваше имя" />
                  <Input type="email" placeholder="Ваш Email" />
                  <Input type="tel" placeholder="Ваш телефон" />
                  <Textarea placeholder="Ваше сообщение (необязательно)" />
                  <Button type="submit" className="w-full">
                    Отправить
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
          <div className="container mt-12 px-4 md:px-6">
             <div className="overflow-hidden rounded-lg">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2499.736025686001!2d63.6260906157159!3d53.2104089799513!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x43d3c26d6b1d4e6f%3A0x8f2d5f8b9e6a0d8e!2z0LDRgNCz0LDQvdC40YHRgtCw0L0g0JjQvdC-LdCQ0LHQuNC90LDRgQ!5e0!3m2!1sru!2skz!4v1620912999999!5m2!1sru!2skz"
                    width="100%"
                    height="450"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    title="Карта"
                ></iframe>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t bg-secondary">
        <div className="container flex flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:flex-row md:px-6">
          <div className="flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-primary" />
            <span className="font-headline text-lg font-semibold">
              AbzalSchool
            </span>
          </div>
          <p className="text-xs text-muted-foreground sm:text-left">
            &copy; {new Date().getFullYear()} AbzalSchool. Все права защищены.
            <br />
            г. Костанай, Казахстан.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="#"
              className="text-xs hover:underline"
              prefetch={false}
            >
              Политика конфиденциальности
            </Link>
            <Link
              href="#"
              className="text-xs hover:underline"
              prefetch={false}
            >
              Условия использования
            </Link>
          </div>
        </div>
      </footer>

      <CourseDetailModal 
        course={selectedCourse}
        isOpen={isCourseModalOpen}
        onOpenChange={setIsCourseModalOpen}
        onShowContactForm={handleShowContactForm}
      />
      <ContactModal
        isOpen={isContactModalOpen}
        onOpenChange={setIsContactModalOpen}
      />
    </div>
  );
}
