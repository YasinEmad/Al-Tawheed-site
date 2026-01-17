// src/data/courses.ts

export interface Lesson {
  title: string;
  duration: string;
}

export interface Course {
  id: number;
  title: string;
  instructor: string;
  duration: string;
  level: string;
  category: string;
  image: string;
  description: string;
  students: string;
  lessons: Lesson[];
}

export const ALL_COURSES: Course[] = [
  { 
    id: 1, 
    title: "شرح كتاب التوحيد", 
    instructor: "د. عبد الله المنصور", 
    duration: "12 حصة", 
    level: "مبتدئ", 
    category: "عقيدة", 
    image: "https://images.unsplash.com/photo-1585036156171-3839efc229b7",
    description: "دورة تأصيلية شاملة تتناول قضايا العقيدة الإسلامية من خلال شرح مفصل لكتاب التوحيد، مع التركيز على فهم السلف الصالح.",
    students: "540 طالب",
    lessons: [
      { title: "مقدمة في علم التوحيد", duration: "45 دقيقة" },
      { title: "فضل التوحيد وما يكفر من الذنوب", duration: "60 دقيقة" },
      { title: "من حقق التوحيد دخل الجنة بغير حساب", duration: "55 دقيقة" },
    ]
  },
  { 
    id: 2, 
    title: "فقه العبادات الميسر", 
    instructor: "الشيخ محمد الفارس", 
    duration: "20 حصة", 
    level: "متوسط", 
    category: "فقه", 
    image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb",
    description: "تيسير أحكام العبادات الأساسية للمسلم المعاصر مع شرح الأدلة من الكتاب والسنة.",
    students: "320 طالب",
    lessons: [
      { title: "كتاب الطهارة - أحكام المياه", duration: "40 دقيقة" },
      { title: "صفة الوضوء الكاملة", duration: "35 دقيقة" },
    ]
  },
  { 
    id: 3, 
    title: "أصول التفسير", 
    instructor: "د. سارة الكريم", 
    duration: "15 حصة", 
    level: "متقدم", 
    category: "علوم قرآن", 
    image: "https://images.unsplash.com/photo-1590076215667-875d4ef2d97e",
    description: "دراسة القواعد والأسس التي يعتمد عليها المفسر في فهم كتاب الله عز وجل.",
    students: "210 طالب",
    lessons: [
      { title: "نشأة علم التفسير", duration: "50 دقيقة" },
      { title: "أنواع التفسير بالاثر والرأي", duration: "65 دقيقة" },
    ]
  },
];